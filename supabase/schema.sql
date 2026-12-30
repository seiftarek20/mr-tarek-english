create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;

create table public.attempts (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  student text not null check (char_length(student) between 2 and 60),
  quiz_id text not null check (char_length(quiz_id) <= 40),
  quiz_title text not null check (char_length(quiz_title) <= 120),
  mode text not null check (mode in ('practice','exam')),
  score numeric(5,1) not null check (score >= 0),
  total numeric(5,1) not null check (total > 0 and total <= 200),
  seconds int not null check (seconds >= 0 and seconds < 86400),
  wrong jsonb not null default '[]'::jsonb check (pg_column_size(wrong) < 6000),
  writing jsonb check (writing is null or pg_column_size(writing) < 12000),
  writing_grade numeric(3,1) check (writing_grade between 0 and 5),
  check (score <= total)
);
create index attempts_quiz_idx on public.attempts (quiz_id, created_at);

create table public.questions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  unit text not null check (unit in ('u1','u2','u3','u4','glimpses','teacher')),
  kind text not null check (kind in ('mcq','tf','fix')),
  prompt text not null check (char_length(prompt) between 3 and 500),
  options jsonb not null check (jsonb_typeof(options) = 'array' and pg_column_size(options) < 3000),
  explanation text not null default '' check (char_length(explanation) <= 500)
);

create table private.teacher (
  id int primary key default 1 check (id = 1),
  pass_hash text not null
);

alter table public.attempts enable row level security;
alter table public.questions enable row level security;
alter table private.teacher enable row level security;

revoke all on public.attempts from anon, authenticated;
revoke insert, update, delete, truncate on public.questions from anon, authenticated;
create policy "anyone reads questions" on public.questions for select to anon, authenticated using (true);

create function private.check_teacher(pass text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from private.teacher t where t.pass_hash = extensions.crypt(pass, t.pass_hash)) then
    raise exception 'wrong_passcode' using errcode = '28000';
  end if;
end $$;

create function public.submit_attempt(p jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare new_id bigint;
begin
  if (select count(*) from public.attempts where created_at > now() - interval '1 minute') > 300 then
    raise exception 'busy';
  end if;
  insert into public.attempts (student, quiz_id, quiz_title, mode, score, total, seconds, wrong, writing)
  values (btrim(p->>'student'), p->>'quiz_id', p->>'quiz_title', p->>'mode',
          (p->>'score')::numeric, (p->>'total')::numeric, (p->>'seconds')::int,
          coalesce(p->'wrong', '[]'::jsonb), nullif(p->'writing', 'null'::jsonb))
  returning id into new_id;
  return new_id;
end $$;

-- Public board: best attempt per student, shown as first name + next initial only.
create function public.leaderboard(p_quiz text) returns table (name text, score numeric, total numeric, seconds int)
language sql stable security definer set search_path = '' as $$
  select split_part(b.student, ' ', 1) ||
         case when split_part(b.student, ' ', 2) <> '' then ' ' || left(split_part(b.student, ' ', 2), 1) || '.' else '' end,
         b.score, b.total, b.seconds
  from (
    select distinct on (lower(a.student)) a.student, a.score, a.total, a.seconds
    from public.attempts a
    where a.quiz_id = p_quiz
    order by lower(a.student), a.score / a.total desc, a.seconds asc
  ) b
  order by b.score / b.total desc, b.seconds asc
  limit 10;
$$;

create function public.teacher_data(pass text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_teacher(pass);
  return jsonb_build_object(
    'attempts', coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc)
                          from (select * from public.attempts order by created_at desc limit 2000) a), '[]'::jsonb));
end $$;

create function public.teacher_grade(pass text, attempt_id bigint, grade numeric) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_teacher(pass);
  update public.attempts set writing_grade = grade where id = attempt_id;
end $$;

create function public.teacher_delete_attempt(pass text, attempt_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_teacher(pass);
  delete from public.attempts where id = attempt_id;
end $$;

create function public.teacher_add_question(pass text, q jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare new_id bigint;
begin
  perform private.check_teacher(pass);
  insert into public.questions (unit, kind, prompt, options, explanation)
  values (q->>'unit', q->>'kind', btrim(q->>'prompt'), q->'options', coalesce(q->>'explanation', ''))
  returning id into new_id;
  return new_id;
end $$;

create function public.teacher_delete_question(pass text, question_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_teacher(pass);
  delete from public.questions where id = question_id;
end $$;

create function public.teacher_change_pass(pass text, new_pass text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_teacher(pass);
  if char_length(new_pass) < 8 then raise exception 'short_passcode'; end if;
  update private.teacher set pass_hash = extensions.crypt(new_pass, extensions.gen_salt('bf', 10)) where id = 1;
end $$;

create function public.ping() returns int language sql stable set search_path = '' as $$ select 1 $$;

revoke all on function private.check_teacher(text) from public, anon, authenticated;
revoke all on function public.submit_attempt(jsonb), public.leaderboard(text), public.teacher_data(text),
  public.teacher_grade(text, bigint, numeric), public.teacher_delete_attempt(text, bigint),
  public.teacher_add_question(text, jsonb), public.teacher_delete_question(text, bigint),
  public.teacher_change_pass(text, text), public.ping() from public, anon, authenticated;
grant execute on function public.submit_attempt(jsonb), public.leaderboard(text), public.teacher_data(text),
  public.teacher_grade(text, bigint, numeric), public.teacher_delete_attempt(text, bigint),
  public.teacher_add_question(text, jsonb), public.teacher_delete_question(text, bigint),
  public.teacher_change_pass(text, text), public.ping() to anon;
