-- Finny RAG: similarity search helper on level_chunks
-- Run in Supabase SQL editor before using the finny-rag Edge Function.

create extension if not exists vector;

create or replace function public.match_level_chunks(
  query_embedding_text text,
  match_count int default 5
)
returns table (
  chunk_id uuid,
  level_id uuid,
  world_id uuid,
  difficulty text,
  is_premium boolean,
  is_boss_level boolean,
  order_index int,
  chunk_type text,
  chunk_text text,
  similarity float
)
language sql
stable
as $$
  select
    lc.id as chunk_id,
    lc.level_id,
    lc.world_id,
    lc.difficulty,
    lc.is_premium,
    lc.is_boss_level,
    lc.order_index,
    lc.chunk_type,
    lc.content as chunk_text,
    1 - (lc.embedding <=> (query_embedding_text::vector)) as similarity
  from public.level_chunks lc
  where lc.content is not null
  order by lc.embedding <=> (query_embedding_text::vector)
  limit greatest(match_count, 1);
$$;

-- Optional but recommended for larger datasets.
-- If this fails with maintenance_work_mem errors, either:
-- 1) skip index creation for now, or
-- 2) use a smaller lists value (below) and retry.
create index if not exists idx_level_chunks_embedding
on public.level_chunks
using ivfflat (embedding vector_cosine_ops)
with (lists = 10);
