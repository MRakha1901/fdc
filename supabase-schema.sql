-- Supabase schema for Klinik Absensi (no seed data)
create extension if not exists "uuid-ossp";

create table if not exists karyawan (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  jabatan text,
  email text unique,
  no_hp text,
  gaji numeric,
  created_at timestamp default now()
);

create table if not exists dokter (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  spesialis text,
  email text unique,
  no_hp text,
  fee_per_pasien numeric,
  created_at timestamp default now()
);

create table if not exists absensi (
  id uuid primary key default uuid_generate_v4(),
  karyawan_id uuid references karyawan(id) on delete cascade,
  tanggal date not null default current_date,
  jam_masuk time,
  jam_pulang time,
  status text check (status in ('hadir','izin','sakit','alpha')),
  created_at timestamp default now()
);

create table if not exists payroll (
  id uuid primary key default uuid_generate_v4(),
  karyawan_id uuid references karyawan(id) on delete cascade,
  bulan varchar(7) not null, -- format YYYY-MM
  gaji_pokok numeric not null,
  bonus numeric default 0,
  potongan numeric default 0,
  total numeric generated always as (gaji_pokok + bonus - potongan) stored,
  created_at timestamp default now()
);

create table if not exists pengeluaran (
  id uuid primary key default uuid_generate_v4(),
  kategori text not null,
  deskripsi text,
  jumlah numeric not null,
  tanggal date default current_date,
  created_at timestamp default now()
);