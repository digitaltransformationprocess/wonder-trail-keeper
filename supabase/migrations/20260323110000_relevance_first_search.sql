-- Relevance-first search: cut popularity blend from 45% → 12%.
-- Famous tools were drowning specialized matches (e.g. Midjourney over Higgsfield).

CREATE OR REPLACE FUNCTION public.search_published_tools(
  q text,
  want_free boolean DEFAULT false,
  want_oss boolean DEFAULT false,
  want_api boolean DEFAULT false,
  want_local boolean DEFAULT false,
  result_limit integer DEFAULT 8
)
RETURNS TABLE (
  id uuid,
  slug text,
  name text,
  summary text,
  rank real
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH cleaned AS (
    SELECT trim(coalesce(q, '')) AS q
  ),
  tsq AS (
    SELECT CASE
      WHEN cleaned.q = '' THEN NULL
      ELSE websearch_to_tsquery('english', cleaned.q)
    END AS query
    FROM cleaned
  )
  SELECT t.id, t.slug, t.name, t.summary,
    (
      CASE
        WHEN tsq.query IS NULL THEN 0::real
        ELSE ts_rank_cd(t.search_tsv, tsq.query)
      END * 0.88
      + coalesce(r.rank_score, 40)::real / 100.0 * 0.12
    )::real AS rank
  FROM public.tools t
  CROSS JOIN tsq
  LEFT JOIN public.tool_internal_ranks r ON r.tool_id = t.id
  WHERE t.status = 'published'
    AND (
      tsq.query IS NULL
      OR t.search_tsv @@ tsq.query
      OR t.name ILIKE '%' || (SELECT q FROM cleaned) || '%'
    )
    AND (NOT want_free OR t.pricing_model IN ('Free', 'Freemium', 'Open source'))
    AND (NOT want_oss OR t.open_source = true)
    AND (NOT want_api OR t.api_available = true)
    AND (NOT want_local OR t.local_available = true)
  ORDER BY rank DESC, coalesce(r.rank_score, 40) DESC, t.name ASC
  LIMIT greatest(1, least(result_limit, 50));
$$;

CREATE OR REPLACE FUNCTION public.search_published_tools_semantic(
  query_embedding vector(1536),
  want_free boolean DEFAULT false,
  want_oss boolean DEFAULT false,
  want_api boolean DEFAULT false,
  want_local boolean DEFAULT false,
  result_limit integer DEFAULT 8
)
RETURNS TABLE (
  id uuid,
  slug text,
  name text,
  summary text,
  distance real
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    t.id,
    t.slug,
    t.name,
    t.summary,
    (
      (e.embedding <=> query_embedding)::real * 0.88
      + (1.0 - coalesce(r.rank_score, 40)::real / 100.0) * 0.12
    )::real AS distance
  FROM public.tool_embeddings e
  JOIN public.tools t ON t.id = e.tool_id
  LEFT JOIN public.tool_internal_ranks r ON r.tool_id = t.id
  WHERE t.status = 'published'::public.tool_status
    AND (
      NOT want_free
      OR t.pricing_model = ANY (ARRAY['Free','Freemium','Open source'])
    )
    AND (NOT want_oss OR t.open_source = true)
    AND (NOT want_api OR t.api_available = true)
    AND (NOT want_local OR t.local_available = true)
  ORDER BY distance ASC, coalesce(r.rank_score, 40) DESC
  LIMIT GREATEST(1, LEAST(COALESCE(result_limit, 8), 50));
$$;
