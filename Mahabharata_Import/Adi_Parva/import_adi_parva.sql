-- DharmaJnana: Mahabharata Adi Parva import
-- First import the three verse CSV files into this staging table using Supabase Table Editor.
create table if not exists public.mahabharata_adi_parva_staging (
  chapter_number integer not null,
  verse_number text not null,
  sanskrit text not null,
  transliteration text,
  speaker text,
  primary key (chapter_number, verse_number)
);

-- Insert staged verses into the existing Adi Parva sections as drafts.
insert into public.verses
(section_id, verse_number, sanskrit, transliteration, speaker, status, review_status)
select ts.id, st.verse_number, st.sanskrit, st.transliteration,
       nullif(st.speaker, ''), 'draft', 'pending'
from public.mahabharata_adi_parva_staging st
join public.text_sections ts
  on ts.scripture_id = '577308b1-72ca-4b21-9826-5ea8aeb052e9'::uuid
 and ts.section_type = 'Adhyaya'
 and ts.section_number = st.chapter_number::text
on conflict (section_id, verse_number) do nothing;

-- Attach the SARIT source to the imported verses.
insert into public.verse_sources (verse_id, source_id, reference_details)
select v.id, '0ef7e298-7333-4a17-b3bb-64b0f9a801e3'::uuid,
       'SARIT Southern Recension; Adi Parva, Adhyaya ' ||
       st.chapter_number || ', verse ' || st.verse_number
from public.mahabharata_adi_parva_staging st
join public.text_sections ts
  on ts.scripture_id = '577308b1-72ca-4b21-9826-5ea8aeb052e9'::uuid
 and ts.section_type = 'Adhyaya'
 and ts.section_number = st.chapter_number::text
join public.verses v
  on v.section_id = ts.id and v.verse_number = st.verse_number
on conflict (verse_id, source_id) do nothing;

-- Audit counts.
select count(*) as staged_rows from public.mahabharata_adi_parva_staging;
select count(*) as adi_parva_verses
from public.verses v
join public.text_sections ts on ts.id=v.section_id
where ts.scripture_id='577308b1-72ca-4b21-9826-5ea8aeb052e9'::uuid
  and ts.section_type='Adhyaya';
