
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    username TEXT,
    phone TEXT,
    date_of_birth DATE
);
