# Mahabharata — Adi Parva import package

Primary text: SARIT Corpus, *Mahabharata* Devanagari XML, Southern Recension, based on the Krishnacharya edition (1906–1914).

Source XML: https://github.com/sarit/SARIT-corpus/blob/master/mahabharata-devanagari.xml  
Source project: https://github.com/sarit/SARIT-corpus  
Licence stated in this individual XML header: CC BY-SA 3.0. Preserve attribution and share-alike for adapted material. SARIT also cautions that it cannot guarantee the rights of all underlying third-party material.

## Extraction audit

- Adi Parva Adhyaya headings found: 260.
- Verse records extracted: 10997.
- Source group-0 metadata records excluded: 258.
- Chapter 1 has source verse-number gap 183; numbering has been preserved, not renumbered.
- Chapter 4 contains 12 verse records.
- Empty verse records after extraction: 0.
- Records are sorted by chapter and source verse number.

## Files

- part_01_chapters_001-090.csv — chapters 1–90 (3822 records)
- part_02_chapters_091-180.csv — chapters 91–180 (4151 records)
- part_03_chapters_181-260.csv — chapters 181–260 (3024 records)
- translations_template.csv — one row per verse, with blank Hindi and English fields.
- import_adi_parva.sql — staging table, verse insertion, and source-link SQL.

## Important editorial note

The IAST column is a mechanical Devanagari transliteration pass, not a critically proofread scholarly transliteration. Review punctuation, sandhi, avagraha, unusual Unicode, and source-specific readings before publication. No Hindi or English translations are included in this extraction.
