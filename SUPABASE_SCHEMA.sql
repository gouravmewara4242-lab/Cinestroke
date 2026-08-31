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

-- Safe migration for existing user_feedback table
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS email VARCHAR(255);
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS message TEXT;
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS role VARCHAR(255);
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS text TEXT;
ALTER TABLE user_feedback ADD COLUMN IF NOT EXISTS rating INT DEFAULT 5;
ALTER TABLE user_feedback ALTER COLUMN email DROP NOT NULL;
ALTER TABLE user_feedback ALTER COLUMN message DROP NOT NULL;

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

-- Policies for viral_content (Portfolio items)
CREATE POLICY "Enable read access to viral_content for all users" ON viral_content
  FOR SELECT USING (true);

CREATE POLICY "Enable insert access to viral_content for all users" ON viral_content
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update access to viral_content for all users" ON viral_content
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete access to viral_content for all users" ON viral_content
  FOR DELETE USING (true);

-- Policies for site_visits (Analytics)
CREATE POLICY "Enable read access to site_visits for all users" ON site_visits
  FOR SELECT USING (true);

CREATE POLICY "Enable insert to site_visits" ON site_visits
  FOR INSERT WITH CHECK (true);

-- Policies for user_feedback (Contact Form & Feedback)
CREATE POLICY "Enable read access to user_feedback for all users" ON user_feedback
  FOR SELECT USING (true);

CREATE POLICY "Enable insert to user_feedback" ON user_feedback
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update to user_feedback for all users" ON user_feedback
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete to user_feedback for all users" ON user_feedback
  FOR DELETE USING (true);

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
-- 4. EXPERIENCES TABLE
-- ============================================================================
-- Stores professional experience entries shown in the Experience section

CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  period VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  contributions TEXT[] NOT NULL DEFAULT '{}',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes
CREATE INDEX IF NOT EXISTS experiences_display_order_idx ON experiences(display_order ASC);
CREATE INDEX IF NOT EXISTS experiences_created_at_idx ON experiences(created_at DESC);

-- RLS Policies
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access to experiences for all users" ON experiences
  FOR SELECT USING (true);

CREATE POLICY "Enable insert to experiences for all users" ON experiences
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update to experiences for all users" ON experiences
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete to experiences for all users" ON experiences
  FOR DELETE USING (true);

-- Trigger for auto-updating timestamps
CREATE TRIGGER update_experiences_updated_at
  BEFORE UPDATE ON experiences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- 5. UNDERGOING PROJECTS TABLE
-- ============================================================================
-- Stores ongoing / in-progress project entries shown in the Experience section

CREATE TABLE IF NOT EXISTS undergoing_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  client VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'In Progress',
  progress INT NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  description TEXT NOT NULL,
  tech TEXT[] NOT NULL DEFAULT '{}',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes
CREATE INDEX IF NOT EXISTS undergoing_projects_display_order_idx ON undergoing_projects(display_order ASC);
CREATE INDEX IF NOT EXISTS undergoing_projects_created_at_idx ON undergoing_projects(created_at DESC);

-- RLS Policies
ALTER TABLE undergoing_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access to undergoing_projects for all users" ON undergoing_projects
  FOR SELECT USING (true);

CREATE POLICY "Enable insert to undergoing_projects for all users" ON undergoing_projects
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update to undergoing_projects for all users" ON undergoing_projects
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Enable delete to undergoing_projects for all users" ON undergoing_projects
  FOR DELETE USING (true);

-- Trigger for auto-updating timestamps
CREATE TRIGGER update_undergoing_projects_updated_at
  BEFORE UPDATE ON undergoing_projects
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
