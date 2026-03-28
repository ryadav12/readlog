-- ReadLog: Supabase schema
-- Run this in the Supabase SQL Editor to set up your database

CREATE TABLE entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('book', 'article', 'podcast', 'video', 'audiobook', 'other')),
  status TEXT NOT NULL DEFAULT 'finished' CHECK (status IN ('in_progress', 'finished', 'abandoned')),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for calendar view queries
CREATE INDEX idx_entries_date ON entries (date);

-- Index for filtering by type
CREATE INDEX idx_entries_type ON entries (type);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER entries_updated_at
  BEFORE UPDATE ON entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
