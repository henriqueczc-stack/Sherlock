-- Action Plans Schema for Supabase
-- This schema supports tracking activities, notes, tasks, and deadlines for student interventions

-- Table: action_plans
-- Stores individual action items for students
CREATE TABLE IF NOT EXISTS action_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'scheduled', 'done', 'cancelled')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category TEXT CHECK (category IN ('academic', 'financial', 'engagement', 'personal', 'other')),
  
  -- Assignment and tracking
  assigned_to UUID REFERENCES auth.users(id),
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  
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

-- Table: action_notes
-- Stores notes and comments for each action
CREATE TABLE IF NOT EXISTS action_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id UUID REFERENCES action_plans(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: action_activities
-- Tracks all activities and changes to actions (audit log)
CREATE TABLE IF NOT EXISTS action_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id UUID REFERENCES action_plans(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  activity_type TEXT NOT NULL CHECK (activity_type IN ('created', 'updated', 'status_changed', 'assigned', 'commented', 'completed', 'reopened')),
  description TEXT,
  metadata JSONB, -- Store additional data like old/new values
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: action_attachments
-- Store file attachments for actions
CREATE TABLE IF NOT EXISTS action_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id UUID REFERENCES action_plans(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  uploaded_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: action_reminders
-- Set reminders for actions
CREATE TABLE IF NOT EXISTS action_reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id UUID REFERENCES action_plans(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  remind_at TIMESTAMPTZ NOT NULL,
  message TEXT,
  sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_action_plans_student ON action_plans(student_id);
CREATE INDEX IF NOT EXISTS idx_action_plans_status ON action_plans(status);
CREATE INDEX IF NOT EXISTS idx_action_plans_assigned ON action_plans(assigned_to);
CREATE INDEX IF NOT EXISTS idx_action_plans_due_date ON action_plans(due_date);
CREATE INDEX IF NOT EXISTS idx_action_notes_action ON action_notes(action_id);
CREATE INDEX IF NOT EXISTS idx_action_activities_action ON action_activities(action_id);
CREATE INDEX IF NOT EXISTS idx_action_attachments_action ON action_attachments(action_id);
CREATE INDEX IF NOT EXISTS idx_action_reminders_user ON action_reminders(user_id, remind_at);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_action_plans_updated_at BEFORE UPDATE ON action_plans
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_action_notes_updated_at BEFORE UPDATE ON action_notes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to log activity when action status changes
CREATE OR REPLACE FUNCTION log_action_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO action_activities (action_id, user_id, activity_type, description, metadata)
    VALUES (
      NEW.id,
      NEW.updated_by,
      'status_changed',
      'Status changed from ' || OLD.status || ' to ' || NEW.status,
      jsonb_build_object('old_status', OLD.status, 'new_status', NEW.status)
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for status change logging
CREATE TRIGGER log_action_status_change_trigger AFTER UPDATE ON action_plans
  FOR EACH ROW EXECUTE FUNCTION log_action_status_change();

-- Enable Row Level Security
ALTER TABLE action_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_reminders ENABLE ROW LEVEL SECURITY;

-- RLS Policies (allow all for authenticated users - customize as needed)
CREATE POLICY "Allow all for authenticated users" ON action_plans
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON action_notes
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON action_activities
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON action_attachments
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON action_reminders
  FOR ALL USING (auth.role() = 'authenticated');

-- Sample data
INSERT INTO action_plans (student_id, title, description, status, priority, category, created_by, due_date)
SELECT 
  id,
  'Contatar aluno sobre baixa frequência',
  'Aluno apresentou queda significativa na frequência. Agendar reunião para entender motivos.',
  'todo',
  'high',
  'academic',
  (SELECT id FROM auth.users LIMIT 1),
  NOW() + INTERVAL '3 days'
FROM students
WHERE risk_score >= 8
LIMIT 5;
