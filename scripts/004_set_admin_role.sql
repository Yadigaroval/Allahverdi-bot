-- Update existing user to sahip role if exists
UPDATE public.profiles 
SET role = 'sahip' 
WHERE email = 'yadigarovallahverdi65@gmail.com';

-- Update the trigger function to automatically set sahip role for admin email
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, role, balance, ip_address)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    CASE 
      WHEN new.email = 'yadigarovallahverdi65@gmail.com' THEN 'sahip'
      ELSE 'uye'
    END,
    0,
    COALESCE(new.raw_user_meta_data ->> 'ip_address', NULL)
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    role = CASE 
      WHEN EXCLUDED.email = 'ticketshotus@gmail.com' THEN 'sahip'
      ELSE profiles.role
    END;

  RETURN new;
END;
$$;
