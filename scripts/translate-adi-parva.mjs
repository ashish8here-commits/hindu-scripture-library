import fs from "node:fs";
import path from "node:path";
import OpenAI from "openai";
import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "Mahabharata_Import", "Adi_Parva");
const OUTPUT_DIR = path.join(DATA_DIR, "translations");
const MODEL = process.env.OPENAI_MODEL || "gpt-6.2-sol";
const BATCH_SIZE = Number(process.env.TRANSLATION_BATCH_SIZE || 10);
const START = Number(process.env.START_CHAPTER || 1);
const END = Number(process.env.END_CHAPTER || 260);

if (!process.env.OPENAI_API_KEY) throw new Error("Missing OPENAI_API_KEY.");
if (!Number.isInteger(START) || !Number.isInteger(END) || START < 1 || END > 260 || START > END) {
  throw new Error("Set START_CHAPTER and END_CHAPTER to a valid range from 1 to 260.");
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function readCsv(file) {
  return parse(fs.readFileSync(file, "utf8"), { columns: true, skip_empty_lines: true, bom: true });
}
function writeCsv(file, rows) {
  const content = stringify(rows, {
    header: true,
    columns: ["chapter_number", "verse_number", "hindi_translation", "english_translation", "translation_status"]
  });
  fs.writeFileSync(file, content, "utf8");
}
function outputFile(chapter) {
  return path.join(OUTPUT_DIR, `chapter_${String(chapter).padStart(3, "0")}.csv`);
}
function readExisting(chapter) {
  const file = outputFile(chapter);
  if (!fs.existsSync(file)) return new Map();
  const rows = readCsv(file);
  return new Map(rows.map(r => [String(r.verse_number), r]));
}
const sourceFiles = [
  "part_01_chapters_001-090.csv",
  "part_02_chapters_091-180.csv",
  "part_03_chapters_181-260.csv"
].map(name => path.join(DATA_DIR, name));
for (const file of sourceFiles) if (!fs.existsSync(file)) throw new Error(`Missing source CSV: ${file}`);

const allVerses = sourceFiles.flatMap(readCsv).map(r => ({
  chapter_number: Number(r.chapter_number),
  verse_number: String(r.verse_number),
  sanskrit: String(r.sanskrit || "").trim(),
  transliteration: String(r.transliteration || "").trim(),
  speaker: String(r.speaker || "").trim()
})).filter(r => r.chapter_number >= START && r.chapter_number <= END);

if (!allVerses.length) throw new Error("No Sanskrit verses found in the selected chapter range.");

const byChapter = new Map();
for (const verse of allVerses) {
  if (!verse.sanskrit) throw new Error(`Empty Sanskrit at chapter ${verse.chapter_number}, verse ${verse.verse_number}`);
  if (!byChapter.has(verse.chapter_number)) byChapter.set(verse.chapter_number, []);
  byChapter.get(verse.chapter_number).push(verse);
}
for (const verses of byChapter.values()) {
  verses.sort((a,b) => Number(a.verse_number) - Number(b.verse_number));
}

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    translations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          verse_number: { type: "string" },
          hindi_translation: { type: "string" },
          english_translation: { type: "string" },
          uncertainty_note: { type: "string" }
        },
        required: ["verse_number", "hindi_translation", "english_translation", "uncertainty_note"]
      }
    }
  },
  required: ["translations"]
};

const instructions = `You are translating the Sanskrit Mahabharata from its supplied source text into Hindi and English for a scholarly public scripture library.

Rules:
- Translate only what the supplied Sanskrit actually says. Do not add explanations, harmonise variants, or import wording from published translations.
- Hindi: clear, grammatically natural modern Hindi, retaining important Sanskrit philosophical and cultural terms where translation would distort them.
- English: precise, readable, restrained scholarly English.
- Preserve names, relationships, numbers, lists, tense, speaker, negation, and theological distinctions.
- Do not silently repair corrupt, incomplete, or doubtful Sanskrit. Translate only what is recoverable and describe uncertainty briefly in uncertainty_note.
- If a verse is grammatically continued from a neighbouring verse, translate the supplied verse faithfully without inventing missing words.
- Treat the speaker and neighbouring verses as context, not as part of the verse unless included in its Sanskrit field.
- Return exactly one translation object for every supplied verse, with the exact verse_number. Do not omit, duplicate, renumber, or reorder verse numbers.
- Return translations only in the requested JSON schema. No commentary outside it.`;

async function translateBatch(chapter, batch, previous, next) {
  const input = {
    parva: "Adi Parva",
    chapter_number: chapter,
    preceding_context: previous ? { verse_number: previous.verse_number, sanskrit: previous.sanskrit } : null,
    following_context: next ? { verse_number: next.verse_number, sanskrit: next.sanskrit } : null,
    verses: batch.map(v => ({
      verse_number: v.verse_number,
      sanskrit: v.sanskrit,
      transliteration: v.transliteration,
      speaker: v.speaker
    }))
  };
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await client.responses.create({
        model: MODEL,
        reasoning: { effort: "medium" },
        instructions,
        input: JSON.stringify(input),
        text: {
          format: {
            type: "json_schema",
            name: "mahabharata_bilingual_translations",
            strict: true,
            schema
          }
        }
      });
      if (!response.output_text) throw new Error("Model returned no structured output.");
      const parsed = JSON.parse(response.output_text);
      const got = parsed.translations;
      const expected = batch.map(v => String(v.verse_number));
      const actual = got.map(v => String(v.verse_number));
      if (actual.length !== expected.length || new Set(actual).size !== actual.length ||
          expected.some(n => !actual.includes(n))) {
        throw new Error(`Verse coverage mismatch. Expected ${expected.join(",")}; got ${actual.join(",")}`);
      }
      for (const row of got) {
        if (!row.hindi_translation?.trim() || !row.english_translation?.trim()) {
          throw new Error(`Empty translation for verse ${row.verse_number}`);
        }
      }
      return new Map(got.map(v => [String(v.verse_number), v]));
    } catch (error) {
      lastError = error;
      if (attempt < 4) await new Promise(resolve => setTimeout(resolve, attempt * 3000));
    }
  }
  throw lastError;
}

let translated = 0;
let skipped = 0;
for (const [chapter, verses] of [...byChapter.entries()].sort((a,b) => a[0]-b[0])) {
  const existing = readExisting(chapter);
  const pending = verses.filter(v => !existing.has(v.verse_number));
  if (!pending.length) {
    console.log(`Chapter ${chapter}: already complete (${verses.length} verses)`);
    skipped += verses.length;
    continue;
  }
  console.log(`Chapter ${chapter}: ${pending.length} of ${verses.length} verses need translation`);
  for (let offset = 0; offset < pending.length; offset += BATCH_SIZE) {
    const batch = pending.slice(offset, offset + BATCH_SIZE);
    const firstIndex = verses.findIndex(v => v.verse_number === batch[0].verse_number);
    const lastIndex = firstIndex + batch.length - 1;
    const result = await translateBatch(chapter, batch, verses[firstIndex - 1], verses[lastIndex + 1]);
    for (const source of batch) {
      const t = result.get(source.verse_number);
      existing.set(source.verse_number, {
        chapter_number: String(chapter),
        verse_number: source.verse_number,
        hindi_translation: t.hindi_translation.trim(),
        english_translation: t.english_translation.trim(),
        translation_status: t.uncertainty_note?.trim() ? "draft_flagged" : "draft"
      });
    }
    const ordered = verses.filter(v => existing.has(v.verse_number))
      .map(v => existing.get(v.verse_number));
    writeCsv(outputFile(chapter), ordered);
    translated += batch.length;
    console.log(`Chapter ${chapter}: saved ${ordered.length}/${verses.length}; total new translations ${translated}`);
    await new Promise(resolve => setTimeout(resolve, 800));
  }
}
console.log(JSON.stringify({
  model: MODEL,
  chapter_range: [START, END],
  source_verses: allVerses.length,
  newly_translated: translated,
  already_present: skipped,
  output_directory: "Mahabharata_Import/Adi_Parva/translations"
}, null, 2));
