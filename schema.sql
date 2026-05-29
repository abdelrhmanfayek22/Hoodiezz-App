create table products (
  id bigint primary key generated always as identity,
  title text,
  price numeric,
  image text,
  description text
);

create table users (
  id uuid primary key,
  email text
);

create table wishlist (
  id bigint primary key generated always as identity,
  user_id uuid references users(id),
  product_id bigint references products(id)
);