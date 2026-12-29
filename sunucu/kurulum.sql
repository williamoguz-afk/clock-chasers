-- Zaman Koşusu: Supabase kurulumu.
-- Supabase panelinde SQL Editor'e yapıştır ve bir kez çalıştır.
-- Tablolara dışarıdan doğrudan erişim yok, her şey aşağıdaki işlevlerden geçer.

create table public.oyuncu (
  id uuid primary key references auth.users (id) on delete cascade,
  ad text not null check (ad ~ '^[a-zA-Z0-9çğıöşüÇĞİÖŞÜ _.-]{3,16}$'),
  kod text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 8),
  rekor int not null default 0 check (rekor >= 0),
  olustu timestamptz not null default now()
);
create table public.arkadas (
  a uuid not null references public.oyuncu (id) on delete cascade,
  b uuid not null references public.oyuncu (id) on delete cascade,
  primary key (a, b),
  check (a < b)
);
create index arkadas_b on public.arkadas (b);
alter table public.oyuncu enable row level security;
alter table public.arkadas enable row level security;
revoke all on public.oyuncu, public.arkadas from public, anon, authenticated;

create function public.profilim() returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('ad', ad, 'kod', kod, 'rekor', rekor)
  from public.oyuncu where id = auth.uid();
$$;

create function public.ad_sec(p_ad text) returns json
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.oyuncu (id, ad) values (auth.uid(), btrim(p_ad))
  on conflict (id) do update set ad = excluded.ad;
  return public.profilim();
end $$;

-- Solucan Deliği tek seferde 300 m atlatır. Bu yüzden sınır, düz koşu hızından (en fazla ~44 m/sn) geniş tutuldu.
create function public.rekor_gonder(p_metre int, p_saniye int) returns int
language plpgsql security definer set search_path = '' as $$
declare r int;
begin
  if p_metre is null or p_saniye is null or p_metre < 1 or p_saniye < 1
     or p_saniye > 7200 or p_metre > 50000
     or p_metre > 300 + 70 * p_saniye then
    raise exception 'gecersiz rekor';
  end if;
  update public.oyuncu set rekor = greatest(rekor, p_metre)
  where id = auth.uid() returning rekor into r;
  return r;
end $$;

create function public.davet_bak(p_kod text) returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('ad', ad, 'rekor', rekor) from public.oyuncu where kod = p_kod;
$$;

create function public.arkadas_ol(p_kod text) returns void
language plpgsql security definer set search_path = '' as $$
declare o uuid; ben uuid := auth.uid();
begin
  select id into o from public.oyuncu where kod = p_kod;
  if o is null or o = ben then raise exception 'gecersiz davet'; end if;
  if (select count(*) from public.arkadas where a = ben or b = ben) >= 200 then
    raise exception 'arkadas siniri';
  end if;
  insert into public.arkadas values (least(o, ben), greatest(o, ben)) on conflict do nothing;
end $$;

create function public.arkadas_sil(p_kod text) returns void
language sql security definer set search_path = '' as $$
  delete from public.arkadas k using public.oyuncu o
  where o.kod = p_kod and k.a = least(o.id, auth.uid()) and k.b = greatest(o.id, auth.uid());
$$;

create function public.ligim() returns json
language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('ad', ad, 'kod', kod, 'rekor', rekor, 'ben', id = auth.uid())
                           order by rekor desc, olustu), '[]'::json)
  from public.oyuncu
  where id = auth.uid()
     or id in (select b from public.arkadas where a = auth.uid())
     or id in (select a from public.arkadas where b = auth.uid());
$$;

create function public.hesap_sil() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;

revoke execute on function public.profilim(), public.ad_sec(text), public.rekor_gonder(int, int),
  public.davet_bak(text), public.arkadas_ol(text), public.arkadas_sil(text), public.ligim(), public.hesap_sil()
  from public, anon, authenticated;
grant execute on function public.profilim(), public.ad_sec(text), public.rekor_gonder(int, int),
  public.davet_bak(text), public.arkadas_ol(text), public.arkadas_sil(text), public.ligim(), public.hesap_sil()
  to authenticated;
-- Davet linkini açan kişi henüz giriş yapmamış olabilir: yalnızca takma ad ve rekoru görür.
grant execute on function public.davet_bak(text) to anon;
