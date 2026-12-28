# Automated Mahabharata translation pipeline

This pipeline generates original Hindi and English draft translations from the repository's SARIT-based Sanskrit CSV files. It does not copy published translations.

## One-time GitHub setup

Add this repository secret:

- Name: OPENAI_API_KEY
- Value: your OpenAI API key

GitHub path: Settings → Secrets and variables → Actions → New repository secret.

Do not put the API key in source files, commits, browser code, or chat messages. ChatGPT subscriptions and API billing are separate; API usage is charged to the OpenAI API account.

## Run

1. Open the repository's Actions tab.
2. Select **Translate Mahabharata Adi Parva**.
3. Choose **Run workflow**.
4. Enter a chapter range. Start with chapters 1–2 as a quality/cost pilot.
5. Review the generated files under `Mahabharata_Import/Adi_Parva/translations/`.
6. Run subsequent chapter ranges. The script skips verse numbers already translated, so reruns resume rather than overwrite completed work.

## Output

One CSV per chapter, containing chapter number, source verse number, Hindi translation, English translation, and draft status. Uncertain or damaged source readings are flagged as `draft_flagged`.

## Important safeguards

- The script validates exact verse-number coverage for every API batch.
- It retries transient or malformed responses.
- It saves each completed batch, so interruption does not discard earlier work.
- Existing Sanskrit CSVs are read-only.
- Generated translations are kept separate from the live website and Supabase translations table until editorial review and import.
- No source verses are published or modified.

## Model

Default: `gpt-6.2-sol`. You can change `OPENAI_MODEL` in the workflow after checking the models enabled for your API account.
