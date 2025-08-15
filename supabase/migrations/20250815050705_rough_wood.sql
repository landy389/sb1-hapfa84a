/*
  # User Roles and Authentication System

  1. New Tables
    - `user_roles` - Define available user roles
    - `user_profiles` - Extended user profile with role information
    - `helpers` - Freelancer/helper specific information
    - `merchants` - Company service provider information
    - `helper_services` - Services offered by helpers
    - `merchant_services` - Services offered by merchants
    
  2. Security
    - Enable RLS on all tables
    - Role-based access policies
    - User can only access data relevant to their role
*/

-- Create user roles enum
CREATE TYPE user_role AS ENUM ('consumer', 'helper', 'merchant');

-- Create user_profiles table (replaces profiles)
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  email text NOT NULL,
  full_name text,
  phone_number text,
  role user_role NOT NULL DEFAULT 'consumer',
  avatar_url text,
  is_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create helpers table for freelancers
CREATE TABLE IF NOT EXISTS helpers (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  bio text,
  experience_years integer DEFAULT 0,
  hourly_rate decimal(10,2),
  availability_schedule jsonb,
  skills text[],
  certifications text[],
  rating decimal(3,2) DEFAULT 0,
  total_reviews integer DEFAULT 0,
  total_jobs integer DEFAULT 0,
  is_available boolean DEFAULT true,
  service_radius_km integer DEFAULT 10,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE helpers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Helpers can manage own profile"
  ON helpers FOR ALL
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Public can view available helpers"
  ON helpers FOR SELECT
  TO authenticated
  USING (is_available = true);

-- Create merchants table for companies
CREATE TABLE IF NOT EXISTS merchants (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  company_name text NOT NULL,
  business_license text,
  description text,
  website_url text,
  business_address text,
  business_phone text,
  rating decimal(3,2) DEFAULT 0,
  total_reviews integer DEFAULT 0,
  total_jobs integer DEFAULT 0,
  is_verified boolean DEFAULT false,
  is_active boolean DEFAULT true,
  operating_hours jsonb,
  service_areas text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE merchants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can manage own profile"
  ON merchants FOR ALL
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Public can view active merchants"
  ON merchants FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Create helper_services table
CREATE TABLE IF NOT EXISTS helper_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  helper_id uuid REFERENCES helpers(id) NOT NULL,
  service_id uuid REFERENCES services(id) NOT NULL,
  custom_price decimal(10,2),
  description text,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(helper_id, service_id)
);

ALTER TABLE helper_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Helpers can manage own services"
  ON helper_services FOR ALL
  TO authenticated
  USING (helper_id = auth.uid());

CREATE POLICY "Public can view available helper services"
  ON helper_services FOR SELECT
  TO authenticated
  USING (is_available = true);

-- Create merchant_services table
CREATE TABLE IF NOT EXISTS merchant_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id uuid REFERENCES merchants(id) NOT NULL,
  service_id uuid REFERENCES services(id) NOT NULL,
  custom_price decimal(10,2),
  description text,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(merchant_id, service_id)
);

ALTER TABLE merchant_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can manage own services"
  ON merchant_services FOR ALL
  TO authenticated
  USING (merchant_id = auth.uid());

CREATE POLICY "Public can view available merchant services"
  ON merchant_services FOR SELECT
  TO authenticated
  USING (is_available = true);

-- Update bookings table to support different provider types
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'bookings' AND column_name = 'provider_type'
  ) THEN
    ALTER TABLE bookings ADD COLUMN provider_type text CHECK (provider_type IN ('helper', 'merchant'));
    ALTER TABLE bookings ADD COLUMN helper_id uuid REFERENCES helpers(id);
    ALTER TABLE bookings ADD COLUMN merchant_id uuid REFERENCES merchants(id);
  END IF;
END $$;

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) NOT NULL,
  reviewer_id uuid REFERENCES auth.users(id) NOT NULL,
  provider_type text NOT NULL CHECK (provider_type IN ('helper', 'merchant')),
  helper_id uuid REFERENCES helpers(id),
  merchant_id uuid REFERENCES merchants(id),
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(booking_id, reviewer_id)
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can create reviews for their bookings"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = reviewer_id);

CREATE POLICY "Public can view reviews"
  ON reviews FOR SELECT
  TO authenticated
  USING (true);

-- Insert sample services
INSERT INTO services (name, description, category, base_price, duration_minutes, icon) VALUES
  ('Oil Change Service', 'Standard oil change with filter replacement', 'automotive', 249.00, 45, 'oil-change'),
  ('Tire Pressure Check', 'Check and adjust tire pressure', 'automotive', 89.00, 30, 'tire-repair'),
  ('Car Battery Replacement', 'Professional battery installation', 'automotive', 299.00, 60, 'battery-change'),
  ('Doctor Home Visit', 'Professional medical consultation at home', 'healthcare', 299.00, 60, 'doctor-visit'),
  ('Dental Consultation', 'Professional dental examination', 'dental', 199.00, 45, 'dental'),
  ('Hair Styling', 'Professional haircut and styling', 'beauty', 149.00, 60, 'beauty'),
  ('Private Tutoring', 'One-on-one educational support', 'education', 199.00, 90, 'education'),
  ('Cash Delivery', 'Emergency cash delivery service', 'financial', 99.00, 30, 'cash-delivery'),
  ('Currency Exchange', 'Foreign currency exchange service', 'financial', 25.00, 15, 'currency-exchange')
ON CONFLICT DO NOTHING;

-- Insert sample service providers
INSERT INTO service_providers (name, description, rating, total_reviews, image_url) VALUES
  ('Mike''s Mobile Mechanics', 'Professional automotive services', 4.9, 124, 'https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg'),
  ('HealthCare Plus', 'Comprehensive healthcare services', 4.8, 89, 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg'),
  ('Smile Dental Care', 'Professional dental services', 4.7, 156, 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg')
ON CONFLICT DO NOTHING;

-- Create function to handle user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'consumer')
  );
  
  -- Create role-specific profile
  IF (NEW.raw_user_meta_data->>'role') = 'helper' THEN
    INSERT INTO helpers (id) VALUES (NEW.id);
  ELSIF (NEW.raw_user_meta_data->>'role') = 'merchant' THEN
    INSERT INTO merchants (id, company_name) 
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'company_name', 'Unnamed Company'));
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_role ON user_profiles(role);
CREATE INDEX IF NOT EXISTS idx_helpers_available ON helpers(is_available);
CREATE INDEX IF NOT EXISTS idx_merchants_active ON merchants(is_active);
CREATE INDEX IF NOT EXISTS idx_bookings_user_status ON bookings(user_id, status);
CREATE INDEX IF NOT EXISTS idx_bookings_provider ON bookings(provider_type, helper_id, merchant_id);