-- DharmaJnana Opinion: count one view per signed-in account per article.
-- Run this migration in the Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.opinion_article_views (
  article_id uuid NOT NULL REFERENCES public.opinion_articles(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  viewed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (article_id, user_id)
);

ALTER TABLE public.opinion_article_views ENABLE ROW LEVEL SECURITY;

-- Do not expose individual viewer records through the public API.
REVOKE ALL ON TABLE public.opinion_article_views FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.increment_opinion_view(article_slug text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  viewer_id uuid;
  target_article_id uuid;
BEGIN
  viewer_id := auth.uid();

  -- Anonymous visitors are not counted.
  IF viewer_id IS NULL THEN
    RETURN;
  END IF;

  SELECT a.id
    INTO target_article_id
  FROM public.opinion_articles AS a
  WHERE a.slug = article_slug
    AND a.status IN ('published', 'archived');

  IF target_article_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.opinion_article_views (article_id, user_id)
  VALUES (target_article_id, viewer_id)
  ON CONFLICT (article_id, user_id) DO NOTHING;

  IF FOUND THEN
    UPDATE public.opinion_articles
    SET view_count = COALESCE(view_count, 0) + 1
    WHERE id = target_article_id;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_opinion_view(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_opinion_view(text) TO authenticated;
