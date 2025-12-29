# The Hidden Gem - Jewellery E-Commerce Website

A beautiful, modern jewellery e-commerce website built with Next.js 16, Supabase, and Tailwind CSS.

## Deploy to Vercel (One-Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SkyBotsDeveloper/jewelapp&project-name=the-hidden-gem&repository-name=the-hidden-gem&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY&envDescription=Supabase%20credentials%20required%20for%20database%20and%20authentication&envLink=https://supabase.com/dashboard/project/_/settings/api)

## Features

- **Shop**: Browse and filter jewellery by categories (Earrings, Necklaces, Bracelets, Rings, Accessories)
- **Collections**: Beautiful showcase of product collections
- **Shopping Cart**: Add items, update quantities, persistent cart
- **Checkout**: PhonePe QR payment with WhatsApp order confirmation
- **User Authentication**: Google OAuth login via Supabase
- **Admin Panel**: Manage products, orders, and admin users
- **Responsive Design**: Works beautifully on all devices

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with Google OAuth
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Deployment**: Vercel

---

## Deployment Guide

### Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **"New Project"**
3. Enter project details:
   - **Name**: `the-hidden-gem` (or any name)
   - **Database Password**: Create a strong password
   - **Region**: Choose nearest to your users
4. Click **"Create new project"** and wait for setup

### Step 2: Get Supabase Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values (you'll need them for Vercel):
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### Step 3: Set Up Database Tables

1. In Supabase dashboard, go to **SQL Editor**
2. Run these SQL scripts in order:

**Script 1: Create Products Table**
```sql
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  image_url TEXT,
  category TEXT NOT NULL DEFAULT 'earrings',
  in_stock BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products" ON products
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage products" ON products
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email'
    )
  );
```

**Script 2: Create Orders Table**
```sql
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  items JSONB NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  delivery_charge DECIMAL(10,2) DEFAULT 100,
  total DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  payment_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can manage all orders" ON orders
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email'
    )
  );
```

**Script 3: Create Admin Users Table**
```sql
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view admin users" ON admin_users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email'
    )
  );

CREATE POLICY "Primary admin can manage admin users" ON admin_users
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email' AND is_primary = true
    )
  );

-- Add primary admin
INSERT INTO admin_users (email, is_primary) 
VALUES ('thehiddengem47@gmail.com', true)
ON CONFLICT (email) DO NOTHING;
```

**Script 4: Seed Sample Products**
```sql
INSERT INTO products (name, description, price, original_price, image_url, category, in_stock, is_featured) VALUES
('Pearl Drop Earrings', 'Elegant white pearl earrings with gold finish', 180, 250, '/white-pearl-flower-earrings.jpg', 'earrings', true, true),
('Gold Heart Earrings', 'Beautiful heart-shaped gold earrings', 220, 280, '/gold-heart-shaped-earrings.jpg', 'earrings', true, true),
('Korean Style Drops', 'Minimalist Korean style drop earrings', 150, 200, '/minimalist-korean-style-drop-earrings.jpg', 'earrings', true, true),
('Moon Pendant Necklace', 'Delicate gold half-moon pendant necklace', 280, 350, '/gold-half-moon-pendant-necklace.jpg', 'necklaces', true, true),
('Traditional Jhumkas', 'Beautiful traditional silver jhumka earrings', 250, 320, '/traditional-silver-jhumka-earrings.jpg', 'earrings', true, false),
('Statement Gold Set', 'Bold gold necklace set with matching earrings', 450, 550, '/elegant-gold-necklace-set-with-stones.jpg', 'necklaces', true, false);
```

### Step 4: Enable Google Authentication

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Click on **Google** and enable it
3. You need Google OAuth credentials:

   **Get Google OAuth Credentials:**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing
   - Go to **APIs & Services** → **Credentials**
   - Click **Create Credentials** → **OAuth 2.0 Client ID**
   - Select **Web application**
   - Add Authorized redirect URI: `https://YOUR_SUPABASE_PROJECT_ID.supabase.co/auth/v1/callback`
   - Copy **Client ID** and **Client Secret**

4. Paste credentials in Supabase Google provider settings
5. Click **Save**

### Step 5: Deploy to Vercel

**Option A: One-Click Deploy**

Click the button at the top of this README

**Option B: Manual Deploy**

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New..."** → **"Project"**
3. Import the `SkyBotsDeveloper/jewelapp` repository
4. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
5. Click **"Deploy"**

### Step 6: Update Redirect URLs

After deployment, update these URLs:

1. **Supabase Dashboard** → **Authentication** → **URL Configuration**:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: Add `https://your-app.vercel.app/**`

2. **Google Cloud Console** → **OAuth 2.0 Client**:
   - Add Authorized JavaScript origin: `https://your-app.vercel.app`
   - Add Authorized redirect URI: `https://your-supabase-project.supabase.co/auth/v1/callback`

---

## Admin Panel Access

The admin panel is accessible at `/admin` for authorized users only.

**Default Admin Email**: `thehiddengem47@gmail.com`

To access admin:
1. Log in with Google using the admin email
2. Go to `/admin`
3. Manage products, orders, and add more admin users

---

## Project Structure

```
├── app/
│   ├── admin/          # Admin panel pages
│   ├── shop/           # Shop and product pages
│   ├── collections/    # Collections page
│   ├── checkout/       # Checkout with QR payment
│   ├── contact/        # Contact page
│   ├── about/          # About page
│   └── account/        # User account pages
├── components/
│   ├── admin/          # Admin components
│   └── ui/             # shadcn/ui components
├── contexts/           # React contexts (cart)
├── lib/
│   └── supabase/       # Supabase client utilities
└── scripts/            # SQL migration scripts
```

---

## Contact & Support

- **Email**: thehiddengem47@gmail.com
- **WhatsApp**: +91 8957938643
- **Instagram**: [@thehiddengemjewellary](https://instagram.com/thehiddengemjewellary)
- **Facebook**: [The Hidden Gem](https://facebook.com/people/The-Hidden-gem)

---

## License

This project is private and proprietary to The Hidden Gem.
