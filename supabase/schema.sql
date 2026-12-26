-- TheLearningTank: saved progress for signed-in learners. Run once in the Supabase SQL editor
-- (Project > SQL Editor > New query > paste > Run). Safe to run again.
--
-- One row per learner. Row Level Security makes the database itself refuse any request that
-- touches another learner's row, even if the app code had a bug. Signed-out visitors can do nothing.

create table if not exists public.progress (
    user_id    uuid primary key references auth.users (id) on delete cascade,
    data       jsonb not null default '{}'::jsonb,
    times      jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now(),
    -- Progress is small (a few KB). The cap stops anyone using the table as free storage.
    constraint progress_data_size  check (pg_column_size(data)  < 200000),
    constraint progress_times_size check (pg_column_size(times) < 100000),
    constraint progress_data_is_object  check (jsonb_typeof(data)  = 'object'),
    constraint progress_times_is_object check (jsonb_typeof(times) = 'object')
);

alter table public.progress enable row level security;
alter table public.progress force row level security;

drop policy if exists "read own progress"   on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;
drop policy if exists "delete own progress" on public.progress;

create policy "read own progress"   on public.progress for select to authenticated using      ((select auth.uid()) = user_id);
create policy "insert own progress" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own progress" on public.progress for update to authenticated using      ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own progress" on public.progress for delete to authenticated using      ((select auth.uid()) = user_id);

-- The anonymous role gets no access at all.
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;
