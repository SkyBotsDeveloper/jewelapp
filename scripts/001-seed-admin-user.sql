-- Seed the initial admin user (thehiddengem47@gmail.com)
-- This ensures the owner can access the admin panel

INSERT INTO admin_users (email, added_by)
VALUES ('thehiddengem47@gmail.com', 'system')
ON CONFLICT (email) DO NOTHING;
