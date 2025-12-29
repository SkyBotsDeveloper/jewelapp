-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  added_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Allow reading admin_users (to check if user is admin)
CREATE POLICY "Anyone can check admin status" ON admin_users FOR SELECT USING (true);

-- Service role can manage admin_users
CREATE POLICY "Service role can manage admins" ON admin_users FOR ALL USING (true);

-- Insert the default admin email
INSERT INTO admin_users (email, added_by) VALUES ('thehiddengem47@gmail.com', 'system') ON CONFLICT (email) DO NOTHING;
