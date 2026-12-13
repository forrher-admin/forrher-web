-- Hide unfinished placeholder Learn articles from the public library.
-- Reviewed articles published later stay visible.

update public.articles
set
  published = false,
  updated_at = now()
where
  source_label ilike '%placeholder%'
  or body_markdown ilike '%PLACEHOLDER:%'
  or body_markdown ilike '%replace with ForrHer-approved content%';
