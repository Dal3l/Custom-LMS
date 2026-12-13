-- The AI assistant also explains placement test reports: one row per explanation,
-- counted in the same monthly limit as lesson generation.
alter table public.ai_usage drop constraint ai_usage_kind_check;
alter table public.ai_usage add constraint ai_usage_kind_check check (kind in ('generate', 'import', 'placement'));
