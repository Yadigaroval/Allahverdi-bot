-- Update existing user ticketshotus@gmail.com to sahib (admin) role
UPDATE public.profiles 
SET role = 'sahib'
WHERE email = 'ticketshotus@gmail.com';

-- If user doesn't exist in profiles yet, we need to update the trigger
-- to auto-assign sahib role when they sign up

-- Update the trigger function to assign sahib role for admin email
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, role, ip_address)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', split_part(NEW.email, '@', 1)),
    NEW.email,
    CASE 
      WHEN NEW.email = 'yadigarovallahverdi65gmail.com' THEN 'sahib'
      ELSE 'uye'
    END,
    COALESCE(NEW.raw_user_meta_data ->> 'ip_address', NULL)
  )
  ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    role = CASE 
      WHEN EXCLUDED.email = 'yadigarovallahverdi65@gmail.com' THEN 'sahib'
      ELSE profiles.role
    END;
  
  RETURN NEW;
END;
$$;
