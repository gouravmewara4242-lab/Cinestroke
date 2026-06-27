-- ============================================================================
-- SUPABASE DATABASE SCHEMA FOR CINESTROKE
-- ============================================================================
-- This file contains all the SQL needed to set up the database in Supabase
-- Copy and paste these queries into the Supabase SQL Editor to create tables

-- ============================================================================
-- 1. VIRAL CONTENT TABLE
-- ============================================================================
-- Stores portfolio content, videos, images, and related information

CREATE TABLE IF NOT EXISTS viral_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  media_url TEXT NOT NULL,
  external_link TEXT,
  category VARCHAR(50) NOT NULL DEFAULT 'motion',
  subcategory VARCHAR(50) NOT NULL DEFAULT 'independent',
  company_name VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Safe migration for existing projects where table already exists
ALTER TABLE viral_content ADD COLUMN IF NOT EXISTS subcategory VARCHAR(50) NOT NULL DEFAULT 'independent';
ALTER TABLE viral_content ADD COLUMN IF NOT EXISTS company_name VARCHAR(255);

-- Safe migration for existing user_feedback table
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS role VARCHAR(255);
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS text TEXT;
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS rating INT DEFAULT 5;
ALTER TABLE user_feedback ALTER COLUMN email DROP NOT NULL;
ALTER TABLE user_feedback ALTER COLUMN message DROP NOT NULL;

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS viral_content_category_idx ON viral_content(category);
CREATE INDEX IF NOT EXISTS viral_content_subcategory_idx ON viral_content(subcategory);
CREATE INDEX IF NOT EXISTS viral_content_created_at_idx ON viral_content(created_at DESC);

-- ============================================================================
-- 2. SITE VISITS / ANALYTICS TABLE
-- ============================================================================
-- Tracks every visit to the site with browser/OS info for analytics

CREATE TABLE IF NOT EXISTS site_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_agent TEXT NOT NULL,
  language VARCHAR(10),
  ip_address INET,
  visited_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for analytics queries
CREATE INDEX IF NOT EXISTS site_visits_visited_at_idx ON site_visits(visited_at DESC);
CREATE INDEX IF NOT EXISTS site_visits_language_idx ON site_visits(language);

-- ============================================================================
-- 3. USER FEEDBACK / CONTACT FORM TABLE
-- ============================================================================
-- Stores feedback and contact form submissions from users

CREATE TABLE IF NOT EXISTS user_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  message TEXT,
  role VARCHAR(255),
  text TEXT,
  rating INT DEFAULT 5,
  is_approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for queries
CREATE INDEX IF NOT EXISTS user_feedback_is_approved_idx ON user_feedback(is_approved);
CREATE INDEX IF NOT EXISTS user_feedback_created_at_idx ON user_feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS user_feedback_email_idx ON user_feedback(email);

-- ============================================================================
-- OPTIONAL: ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================================================
-- This is recommended for production - adjust policies as needed

-- Enable RLS on all tables
ALTER TABLE viral_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_feedback ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read viral_content
CREATE POLICY "Enable read access to viral_content for all users" ON viral_content
  FOR SELECT USING (true);

-- Policy: Everyone can read site_visits (for analytics)
CREATE POLICY "Enable read access to site_visits for all users" ON site_visits
  FOR SELECT USING (true);

-- Policy: Allow anyone to insert into site_visits
CREATE POLICY "Enable insert to site_visits" ON site_visits
  FOR INSERT WITH CHECK (true);

-- Policy: Everyone can read approved user_feedback
CREATE POLICY "Enable read access to approved feedback" ON user_feedback
  FOR SELECT USING (is_approved = true);

-- Policy: Allow anyone to insert into user_feedback (contact form)
CREATE POLICY "Enable insert to user_feedback" ON user_feedback
  FOR INSERT WITH CHECK (true);

-- ============================================================================
-- OPTIONAL: TRIGGERS FOR AUTO-UPDATING TIMESTAMPS
-- ============================================================================
-- Automatically updates the updated_at column

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for viral_content
CREATE TRIGGER update_viral_content_updated_at
  BEFORE UPDATE ON viral_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for user_feedback
CREATE TRIGGER update_user_feedback_updated_at
  BEFORE UPDATE ON user_feedback
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- OPTIONAL: SAMPLE DATA (for testing)
-- ============================================================================
-- Uncomment these to add sample data

-- INSERT INTO viral_content (title, media_url, category, external_link) VALUES
-- ('Amazing Motion Piece', 'https://example.com/video1.mp4', 'motion', 'https://dribbble.com/example'),
-- ('UI Design', 'https://example.com/ui1.png', 'ui', NULL);

-- INSERT INTO user_feedback (name, email, message) VALUES
-- ('John Doe', 'john@example.com', 'Great work!', false);

-- ============================================================================
-- NOTES
-- ============================================================================
-- 1. Adjust RLS policies based on your authentication setup
-- 2. Consider adding more fields to tables as needed
-- 3. Back up your data regularly
-- 4. Monitor performance and add indexes as queries grow
