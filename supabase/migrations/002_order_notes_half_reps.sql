-- Update 2: exercise order, session notes, and half reps (e.g. 12.5).
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Safe to re-run, and nothing already logged is changed or lost.

-- Notes for the session ("felt sick today, had a cold").
alter table public.workouts add column if not exists notes text;

-- Which order the exercises were done in that session: { "Deadlift": 1, "Lat Pulldown": 2, ... }
alter table public.workouts add column if not exists exercise_order jsonb not null default '{}'::jsonb;

-- Reps were whole numbers only; allow decimals. Existing values carry over unchanged.
alter table public.sets alter column reps type numeric(5,2);
