-- ============================================
-- USER ASSESSMENT SCHEMA
-- Store onboarding quiz results and predictions
-- ============================================

-- Table to store assessment results
CREATE TABLE IF NOT EXISTS user_assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answers JSONB NOT NULL, -- Array of {worldId, questionId, isCorrect, timeTaken}
  world_scores JSONB NOT NULL, -- Array of {worldId, worldName, score, correctCount, totalCount, avgTime}
  overall_score NUMERIC(5,2) NOT NULL, -- Percentage 0-100
  recommended_world_id UUID REFERENCES worlds(id),
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Table to store assessment questions (curated from all worlds)
CREATE TABLE IF NOT EXISTS assessment_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  world_id UUID NOT NULL REFERENCES worlds(id) ON DELETE CASCADE,
  source_question_id UUID REFERENCES level_questions(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL,
  question_text TEXT NOT NULL,
  question_subtext TEXT,
  options JSONB,
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  difficulty INTEGER DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 5),
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- RLS Policies
ALTER TABLE user_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their assessments" ON user_assessments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their assessments" ON user_assessments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can view active assessment questions" ON assessment_questions
  FOR SELECT USING (is_active = true);

-- Indexes
CREATE INDEX idx_user_assessments_user ON user_assessments(user_id);
CREATE INDEX idx_user_assessments_completed ON user_assessments(completed_at DESC);
CREATE INDEX idx_assessment_questions_world ON assessment_questions(world_id);
CREATE INDEX idx_assessment_questions_order ON assessment_questions(order_index);
CREATE INDEX idx_assessment_questions_active ON assessment_questions(is_active);

-- Trigger for updated_at
CREATE TRIGGER update_assessment_questions_updated_at BEFORE UPDATE ON assessment_questions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
