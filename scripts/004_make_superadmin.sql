-- Make rophile.khan@gmail.com a superadmin
UPDATE profiles 
SET is_superadmin = true
WHERE email = 'rophile.khan@gmail.com';

-- Create default admin role if not exists
INSERT INTO roles (name, description)
VALUES ('Superadmin', 'Full system access') ON CONFLICT DO NOTHING;
