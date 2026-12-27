-- TheLearningTank database. Run the whole file in the Supabase SQL editor
-- (Project > SQL Editor > New query > paste > Run). Safe to run again: it only creates what is missing,
-- and replaces its own rules and functions.
--
-- What it sets up
--   progress        saved progress, one private row per signed-in learner
--   profiles        a unique public username per learner
--   comments        lesson comments with one level of replies
--   comment_votes   one upvote per learner per comment
--   comment_reports a report hides a comment once 3 different learners report it
--   suspensions     accounts you have suspended (owner-only table)
--   moderation_log  a record of hides and suspensions (owner-only table)
--   delete_my_account()   lets a learner delete their own account (their comments stay, as [deleted account])
--
-- Row Level Security makes the database itself refuse anything the rules below do not allow, even if the
-- app code had a bug. Signed-out visitors can read usernames and comments, and nothing else.
--
-- Suspending someone: Table Editor > suspensions > Insert row (user_id, optional until, reason). Leave `until`
-- empty for a permanent suspension, delete the row to lift it. Banning in Authentication > Users also works:
-- both stop that person commenting, voting and reporting straight away, not just at their next sign-in.
--
-- Moderating: open Table Editor > comments. Hidden comments have hidden = true. Set it back to false to
-- restore one, or delete the row to remove it. Reports are in comment_reports (only you can read them).

-- ---------------------------------------------------------------- progress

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

-- ---------------------------------------------------------------- profiles (unique usernames)

create table if not exists public.profiles (
    user_id    uuid primary key references auth.users (id) on delete cascade,
    username   text not null,
    created_at timestamptz not null default now(),
    -- The app checks letters and numbers in any language. The database is the backstop: a sane length, no
    -- leading or trailing spaces, no control characters, and nothing that looks like markup or an email.
    constraint profiles_username_shape check (
        char_length(username) between 2 and 30
        and username = btrim(username)
        and username !~ '[[:cntrl:]<>@"\\]'
    ),
    -- Names that could be mistaken for the site's own staff.
    constraint profiles_username_not_reserved check (
        lower(username) not in ('admin', 'administrator', 'moderator', 'mod', 'staff', 'support', 'owner', 'official', 'thelearningtank', 'learningtank')
    )
);

-- One username per person, ignoring capital letters: "Sam" and "sam" are the same name.
create unique index if not exists profiles_username_lower on public.profiles (lower(username));

alter table public.profiles enable row level security;
alter table public.profiles force row level security;

drop policy if exists "usernames are public"      on public.profiles;
drop policy if exists "create own profile"        on public.profiles;
drop policy if exists "rename own profile"        on public.profiles;

create policy "usernames are public" on public.profiles for select to anon, authenticated using (true);
create policy "create own profile"   on public.profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rename own profile"   on public.profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Only the id and username are readable, and only the username can be changed.
revoke all on public.profiles from anon, authenticated;
grant select (user_id, username) on public.profiles to anon, authenticated;
grant insert (user_id, username) on public.profiles to authenticated;
grant update (username)          on public.profiles to authenticated;

-- Lets the sign-up form say "taken" before anything is created.
create or replace function public.username_available(name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select not exists (select 1 from public.profiles where lower(username) = lower(btrim(name)))
       and lower(btrim(name)) not in ('admin', 'administrator', 'moderator', 'mod', 'staff', 'support', 'owner', 'official', 'thelearningtank', 'learningtank');
$$;

revoke all on function public.username_available(text) from public;
grant execute on function public.username_available(text) to anon, authenticated;

-- ---------------------------------------------------------------- comments

create table if not exists public.comments (
    id         uuid primary key default gen_random_uuid(),
    -- "course-id/lesson-slug", for example "content-creation/where-to-cut"
    lesson_key text not null check (lesson_key ~ '^[a-z0-9-]{1,80}/[a-z0-9-]{1,80}$'),
    -- Becomes null when the author deletes their account; the comment stays and shows as [deleted account].
    user_id    uuid references public.profiles (user_id) on delete set null,
    parent_id  uuid references public.comments (id) on delete cascade,
    body       text not null check (char_length(btrim(body)) between 1 and 1000),
    votes      integer not null default 0 check (votes >= 0),
    hidden     boolean not null default false,
    created_at timestamptz not null default now(),
    edited_at  timestamptz
);

create index if not exists comments_by_lesson on public.comments (lesson_key, created_at desc);
-- Upgrade for databases created before comments could outlive their author. Safe to run again.
alter table public.comments alter column user_id drop not null;
alter table public.comments drop constraint if exists comments_user_id_fkey;
alter table public.comments add constraint comments_user_id_fkey foreign key (user_id) references public.profiles (user_id) on delete set null;

create index if not exists comments_by_parent on public.comments (parent_id);
create index if not exists comments_by_user   on public.comments (user_id, created_at desc);

alter table public.comments enable row level security;
alter table public.comments force row level security;

drop policy if exists "read visible comments" on public.comments;
drop policy if exists "post own comment"      on public.comments;
drop policy if exists "edit own comment"      on public.comments;
drop policy if exists "delete own comment"    on public.comments;

-- Everyone can read comments that are not hidden. An author still sees their own hidden comment.
create policy "read visible comments" on public.comments for select to anon, authenticated
    using (not hidden or user_id = (select auth.uid()));
create policy "post own comment" on public.comments for insert to authenticated
    with check (user_id = (select auth.uid()));
create policy "edit own comment" on public.comments for update to authenticated
    using (user_id = (select auth.uid()) and not hidden) with check (user_id = (select auth.uid()));
create policy "delete own comment" on public.comments for delete to authenticated
    using (user_id = (select auth.uid()));

-- Column grants: a learner can send only the text and where it goes. Votes, hidden and the times are set by
-- the database itself, so they cannot be forged.
revoke all on public.comments from anon, authenticated;
grant select on public.comments to anon, authenticated;
grant insert (lesson_key, user_id, parent_id, body) on public.comments to authenticated;
grant update (body) on public.comments to authenticated;
grant delete on public.comments to authenticated;

create or replace function public.comments_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
    parent record;
    last_minute integer;
    last_day integer;
begin
    perform public.assert_not_blocked(new.user_id);
    if new.parent_id is not null then
        select lesson_key, parent_id into parent from public.comments where id = new.parent_id;
        if not found then
            raise exception 'That comment no longer exists.';
        end if;
        if parent.parent_id is not null then
            raise exception 'You can reply to a comment, but not to a reply.';
        end if;
        if parent.lesson_key <> new.lesson_key then
            raise exception 'A reply has to be on the same lesson.';
        end if;
    end if;

    -- A simple brake on spam: 3 comments a minute and 50 a day.
    select count(*) into last_minute from public.comments where user_id = new.user_id and created_at > now() - interval '1 minute';
    if last_minute >= 3 then
        raise exception 'You are posting too fast. Wait a minute and try again.';
    end if;
    select count(*) into last_day from public.comments where user_id = new.user_id and created_at > now() - interval '1 day';
    if last_day >= 50 then
        raise exception 'You have reached the daily limit for comments.';
    end if;

    new.body := btrim(new.body);

    -- Posting the same words twice (a double click, a refresh and resend) is refused.
    if exists (
        select 1 from public.comments
        where user_id = new.user_id and lesson_key = new.lesson_key and parent_id is not distinct from new.parent_id
          and body = new.body and created_at > now() - interval '1 day'
    ) then
        raise exception 'You already posted that.';
    end if;
    return new;
end;
$$;

drop trigger if exists comments_before_insert on public.comments;
create trigger comments_before_insert before insert on public.comments
    for each row execute function public.comments_before_insert();

create or replace function public.comments_before_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    -- Moderation changes (hidden) are not edits by the author; only a change of text is checked.
    if new.body is distinct from old.body then
        perform public.assert_not_blocked(old.user_id);
    end if;
    new.body := btrim(new.body);
    if new.body is distinct from old.body then
        new.edited_at := now();
    end if;
    return new;
end;
$$;

drop trigger if exists comments_before_update on public.comments;
create trigger comments_before_update before update on public.comments
    for each row execute function public.comments_before_update();

-- ---------------------------------------------------------------- suspensions and the moderation log

-- Only you (the dashboard) can read or write these two tables: row security is on and nothing is granted.
create table if not exists public.suspensions (
    user_id    uuid primary key references auth.users (id) on delete cascade,
    until      timestamptz,          -- empty = permanent
    reason     text,
    created_at timestamptz not null default now()
);
alter table public.suspensions enable row level security;
alter table public.suspensions force row level security;
revoke all on public.suspensions from anon, authenticated;

create table if not exists public.moderation_log (
    id         bigint generated always as identity primary key,
    at         timestamptz not null default now(),
    action     text not null,        -- hidden, unhidden, suspended, unsuspended
    comment_id uuid,                 -- no foreign key: the record outlives the comment
    user_id    uuid,
    note       text
);
alter table public.moderation_log enable row level security;
alter table public.moderation_log force row level security;
revoke all on public.moderation_log from anon, authenticated;

-- True when the account is suspended here, or banned in Authentication > Users.
create or replace function public.is_blocked(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (select 1 from public.suspensions where user_id = uid and (until is null or until > now()))
        or exists (select 1 from auth.users where id = uid and banned_until is not null and banned_until > now());
$$;
revoke all on function public.is_blocked(uuid) from public, anon, authenticated;

create or replace function public.assert_not_blocked(uid uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    if uid is not null and public.is_blocked(uid) then
        raise exception 'This account is suspended.';
    end if;
end;
$$;
revoke all on function public.assert_not_blocked(uuid) from public, anon, authenticated;

create or replace function public.log_suspension()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if tg_op = 'DELETE' then
        insert into public.moderation_log (action, user_id, note) values ('unsuspended', old.user_id, old.reason);
        return old;
    end if;
    insert into public.moderation_log (action, user_id, note) values ('suspended', new.user_id, new.reason);
    return new;
end;
$$;
drop trigger if exists log_suspension on public.suspensions;
create trigger log_suspension after insert or delete on public.suspensions
    for each row execute function public.log_suspension();

create or replace function public.log_hidden_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if new.hidden is distinct from old.hidden then
        insert into public.moderation_log (action, comment_id, user_id) values (case when new.hidden then 'hidden' else 'unhidden' end, new.id, new.user_id);
    end if;
    return new;
end;
$$;
drop trigger if exists log_hidden_change on public.comments;
create trigger log_hidden_change after update of hidden on public.comments
    for each row execute function public.log_hidden_change();

-- ---------------------------------------------------------------- votes

create table if not exists public.comment_votes (
    comment_id uuid not null references public.comments (id) on delete cascade,
    user_id    uuid not null references auth.users (id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (comment_id, user_id)
);

alter table public.comment_votes enable row level security;
alter table public.comment_votes force row level security;

drop policy if exists "read own votes"   on public.comment_votes;
drop policy if exists "vote as yourself" on public.comment_votes;
drop policy if exists "remove own vote"  on public.comment_votes;

create policy "read own votes"   on public.comment_votes for select to authenticated using (user_id = (select auth.uid()));
create policy "vote as yourself" on public.comment_votes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "remove own vote"  on public.comment_votes for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.comment_votes from anon, authenticated;
grant select, delete on public.comment_votes to authenticated;
grant insert (comment_id, user_id) on public.comment_votes to authenticated;

create or replace function public.comment_votes_apply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if tg_op = 'INSERT' then
        perform public.assert_not_blocked(new.user_id);
        if exists (select 1 from public.comments where id = new.comment_id and user_id = new.user_id) then
            raise exception 'You cannot vote for your own comment.';
        end if;
        update public.comments set votes = votes + 1 where id = new.comment_id;
        return new;
    end if;
    update public.comments set votes = greatest(votes - 1, 0) where id = old.comment_id;
    return old;
end;
$$;

drop trigger if exists comment_votes_apply on public.comment_votes;
create trigger comment_votes_apply after insert or delete on public.comment_votes
    for each row execute function public.comment_votes_apply();

-- ---------------------------------------------------------------- reports

create table if not exists public.comment_reports (
    comment_id uuid not null references public.comments (id) on delete cascade,
    user_id    uuid not null references auth.users (id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (comment_id, user_id)
);

alter table public.comment_reports enable row level security;
alter table public.comment_reports force row level security;

drop policy if exists "report as yourself" on public.comment_reports;
create policy "report as yourself" on public.comment_reports for insert to authenticated with check (user_id = (select auth.uid()));

-- No read policy: only you, in the dashboard, can see who reported what.
revoke all on public.comment_reports from anon, authenticated;
grant insert (comment_id, user_id) on public.comment_reports to authenticated;

create or replace function public.comment_reports_apply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    perform public.assert_not_blocked(new.user_id);
    if exists (select 1 from public.comments where id = new.comment_id and user_id = new.user_id) then
        raise exception 'You cannot report your own comment.';
    end if;
    -- Three different learners reporting a comment hides it until you review it.
    if (select count(*) from public.comment_reports where comment_id = new.comment_id) + 1 >= 3 then
        update public.comments set hidden = true where id = new.comment_id;
    end if;
    return new;
end;
$$;

drop trigger if exists comment_reports_apply on public.comment_reports;
create trigger comment_reports_apply before insert on public.comment_reports
    for each row execute function public.comment_reports_apply();

-- ---------------------------------------------------------------- delete my account

-- Lets a signed-in learner delete their own account. Their progress, username, votes and reports are deleted
-- with it. Their comments stay, with the author cleared. The function only ever deletes the caller's own account.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    if auth.uid() is null then
        raise exception 'You are not signed in.';
    end if;
    delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
