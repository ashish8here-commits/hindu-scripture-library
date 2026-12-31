-- Scripture Library administration
-- Preserve public read access and grant write access only to authenticated site administrators.
-- Apply this migration in the Supabase SQL Editor.

ALTER TABLE public.scriptures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.text_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.translations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read scripture records" ON public.scriptures;
CREATE POLICY "Public read scripture records"
  ON public.scriptures FOR SELECT TO anon, authenticated
  USING (true);
DROP POLICY IF EXISTS "Admins manage scripture records" ON public.scriptures;
CREATE POLICY "Admins manage scripture records"
  ON public.scriptures FOR ALL TO authenticated
  USING (public.is_opinion_admin())
  WITH CHECK (public.is_opinion_admin());

DROP POLICY IF EXISTS "Public read scripture sections" ON public.text_sections;
CREATE POLICY "Public read scripture sections"
  ON public.text_sections FOR SELECT TO anon, authenticated
  USING (true);
DROP POLICY IF EXISTS "Admins manage scripture sections" ON public.text_sections;
CREATE POLICY "Admins manage scripture sections"
  ON public.text_sections FOR ALL TO authenticated
  USING (public.is_opinion_admin())
  WITH CHECK (public.is_opinion_admin());

DROP POLICY IF EXISTS "Public read scripture verses" ON public.verses;
CREATE POLICY "Public read scripture verses"
  ON public.verses FOR SELECT TO anon, authenticated
  USING (true);
DROP POLICY IF EXISTS "Admins manage scripture verses" ON public.verses;
CREATE POLICY "Admins manage scripture verses"
  ON public.verses FOR ALL TO authenticated
  USING (public.is_opinion_admin())
  WITH CHECK (public.is_opinion_admin());

DROP POLICY IF EXISTS "Public read scripture translations" ON public.translations;
CREATE POLICY "Public read scripture translations"
  ON public.translations FOR SELECT TO anon, authenticated
  USING (true);
DROP POLICY IF EXISTS "Admins manage scripture translations" ON public.translations;
CREATE POLICY "Admins manage scripture translations"
  ON public.translations FOR ALL TO authenticated
  USING (public.is_opinion_admin())
  WITH CHECK (public.is_opinion_admin());

GRANT SELECT ON public.scriptures, public.text_sections, public.verses, public.translations TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.scriptures, public.text_sections, public.verses, public.translations TO authenticated;
