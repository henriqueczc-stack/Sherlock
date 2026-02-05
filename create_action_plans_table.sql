-- Action Plans Table (Simplified - No Auth Dependencies)
-- Run this in Supabase SQL Editor

-- Drop existing table if needed (uncomment to reset)
-- DROP TABLE IF EXISTS action_plans CASCADE;

CREATE TABLE IF NOT EXISTS action_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'scheduled', 'done', 'cancelled')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category TEXT CHECK (category IN ('academic', 'financial', 'engagement', 'personal', 'other')),
  
  -- Assignment and tracking (without auth.users dependencies)
  assigned_to UUID,
  created_by UUID,
  
  -- Dates
  due_date TIMESTAMPTZ,
  scheduled_date TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Tags for filtering
  tags TEXT[]
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_action_plans_student ON action_plans(student_id);
CREATE INDEX IF NOT EXISTS idx_action_plans_status ON action_plans(status);
CREATE INDEX IF NOT EXISTS idx_action_plans_priority ON action_plans(priority);
CREATE INDEX IF NOT EXISTS idx_action_plans_due_date ON action_plans(due_date);
CREATE INDEX IF NOT EXISTS idx_action_plans_created_at ON action_plans(created_at);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_action_plans_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at
DROP TRIGGER IF EXISTS update_action_plans_updated_at_trigger ON action_plans;
CREATE TRIGGER update_action_plans_updated_at_trigger
  BEFORE UPDATE ON action_plans
  FOR EACH ROW
  EXECUTE FUNCTION update_action_plans_updated_at();

-- Enable Row Level Security
ALTER TABLE action_plans ENABLE ROW LEVEL SECURITY;

-- RLS Policy - Allow all for now (for development)
DROP POLICY IF EXISTS "Allow all for development" ON action_plans;
CREATE POLICY "Allow all for development" ON action_plans
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Verify table creation
SELECT 
  'action_plans' as table_name,
  COUNT(*) as record_count
FROM action_plans;

SELECT 'Table created successfully!' as status;
