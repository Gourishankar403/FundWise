-- ============================================
-- FUNDLINGO LEARNING SYSTEM SCHEMA
-- Duolingo-style Worlds, Levels, and Questions
-- ============================================

-- ============================================
-- 1. WORLDS TABLE - Learning Categories/Worlds
-- ============================================
CREATE TABLE IF NOT EXISTS worlds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  description TEXT,
  icon TEXT, -- emoji or icon name
  color TEXT NOT NULL DEFAULT '#C8ECD0', -- theme color for the world
  background_color TEXT DEFAULT '#F5F5F5',
  image_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  is_premium BOOLEAN DEFAULT false,
  required_xp INTEGER DEFAULT 0, -- XP needed to unlock this world
  total_levels INTEGER DEFAULT 0, -- cached count
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ============================================
-- 2. LEVELS TABLE - Levels within each World
-- ============================================
CREATE TABLE IF NOT EXISTS levels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  world_id UUID NOT NULL REFERENCES worlds(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  display_name TEXT NOT NULL,
  description TEXT,
  icon TEXT, -- emoji
  order_index INTEGER NOT NULL DEFAULT 0,
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'easy',
  xp_reward INTEGER DEFAULT 20,
  coins_reward INTEGER DEFAULT 10,
  hearts_required INTEGER DEFAULT 3, -- lives/hearts to start
  passing_score INTEGER DEFAULT 70, -- percentage to pass
  time_limit_seconds INTEGER, -- optional time limit
  is_active BOOLEAN DEFAULT true,
  is_premium BOOLEAN DEFAULT false,
  is_boss_level BOOLEAN DEFAULT false, -- special challenge level
  required_levels JSONB DEFAULT '[]'::jsonb, -- prerequisite level IDs
  total_questions INTEGER DEFAULT 0, -- cached count
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(world_id, order_index)
);

-- ============================================
-- 3. QUESTIONS TABLE - Questions for each Level
-- ============================================
-- Question types:
-- 'mcq'          - Multiple Choice Question
-- 'matching'     - Match pairs (left to right)
-- 'true_false'   - True or False
-- 'fill_blank'   - Fill in the blank
-- 'ordering'     - Put items in correct order
-- 'image_mcq'    - MCQ with images as options
-- 'select_wrong' - Select the incorrect option
-- 'myth_fact'    - Myth or Fact (True/False skin)
-- 'swipe_yes_no' - Swipe left/right for No/Yes
-- 'this_or_that' - Choose between two options (A vs B)
-- 'story'        - Story-based scenario questions
-- 'time_attack'  - Timed quick-fire questions

CREATE TABLE IF NOT EXISTS level_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  level_id UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL CHECK (question_type IN (
    'mcq',
    'matching',
    'true_false',
    'fill_blank',
    'ordering',
    'image_mcq',
    'select_wrong',
    'myth_fact',
    'swipe_yes_no',
    'this_or_that',
    'story',
    'time_attack'
  )),
  question_text TEXT NOT NULL,
  question_subtext TEXT, -- additional hint or context
  question_image_url TEXT, -- optional image for the question
  
  -- For MCQ questions
  options JSONB, -- Array of {id, text, image_url?}
  correct_answer TEXT, -- For MCQ: option id, For true_false: 'true'/'false'
  
  -- For Matching questions
  -- pairs: [{left: "Term", right: "Definition"}]
  matching_pairs JSONB,
  
  -- For Fill in blank
  -- sentence with ___blank___ placeholder
  fill_template TEXT,
  fill_options JSONB, -- Array of possible words to choose from
  fill_correct TEXT, -- correct word
  
  -- For Ordering questions
  ordering_items JSONB, -- Array of items to order
  ordering_correct JSONB, -- Correct order (array of indices or ids)
  
  -- For This or That questions
  this_or_that_options JSONB, -- Array of 2 options [{id, text, image_url?}]
  
  -- For Story mode questions
  story_content JSONB, -- {title, narrative, scenario, character?}
  
  -- Common fields
  explanation TEXT, -- Shown after answering
  hint TEXT, -- Optional hint
  difficulty INTEGER DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 5),
  points INTEGER DEFAULT 10,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ============================================
-- 4. USER WORLD PROGRESS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_world_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  world_id UUID NOT NULL REFERENCES worlds(id) ON DELETE CASCADE,
  unlocked BOOLEAN DEFAULT false,
  unlocked_at TIMESTAMP WITH TIME ZONE,
  levels_completed INTEGER DEFAULT 0,
  total_xp_earned INTEGER DEFAULT 0,
  last_played_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, world_id)
);

-- ============================================
-- 5. USER LEVEL PROGRESS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_level_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  level_id UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  world_id UUID NOT NULL REFERENCES worlds(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('locked', 'unlocked', 'in_progress', 'completed')) DEFAULT 'locked',
  stars INTEGER DEFAULT 0 CHECK (stars BETWEEN 0 AND 3), -- 0-3 stars based on performance
  best_score INTEGER DEFAULT 0,
  attempts INTEGER DEFAULT 0,
  total_time_seconds INTEGER DEFAULT 0,
  last_attempt_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  xp_earned INTEGER DEFAULT 0,
  coins_earned INTEGER DEFAULT 0,
  perfect_runs INTEGER DEFAULT 0, -- times completed without mistakes
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, level_id)
);

-- ============================================
-- 6. LEVEL SESSION TABLE - Track each attempt
-- ============================================
CREATE TABLE IF NOT EXISTS level_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  level_id UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  ended_at TIMESTAMP WITH TIME ZONE,
  score INTEGER DEFAULT 0,
  questions_answered INTEGER DEFAULT 0,
  questions_correct INTEGER DEFAULT 0,
  hearts_remaining INTEGER DEFAULT 3,
  time_spent_seconds INTEGER DEFAULT 0,
  answers JSONB DEFAULT '[]'::jsonb, -- [{question_id, answer, correct, time_ms}]
  status TEXT CHECK (status IN ('active', 'completed', 'failed', 'abandoned')) DEFAULT 'active',
  xp_earned INTEGER DEFAULT 0,
  coins_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE worlds ENABLE ROW LEVEL SECURITY;
ALTER TABLE levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE level_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_world_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_level_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE level_sessions ENABLE ROW LEVEL SECURITY;

-- Public read for worlds, levels, questions
CREATE POLICY "Anyone can view active worlds" ON worlds
  FOR SELECT USING (is_active = true);

CREATE POLICY "Anyone can view active levels" ON levels
  FOR SELECT USING (is_active = true);

CREATE POLICY "Anyone can view active questions" ON level_questions
  FOR SELECT USING (is_active = true);

-- User progress policies
CREATE POLICY "Users can view their world progress" ON user_world_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their world progress" ON user_world_progress
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their level progress" ON user_level_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their level progress" ON user_level_progress
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their sessions" ON level_sessions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their sessions" ON level_sessions
  FOR ALL USING (auth.uid() = user_id);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_worlds_order ON worlds(order_index);
CREATE INDEX idx_worlds_active ON worlds(is_active);

CREATE INDEX idx_levels_world ON levels(world_id);
CREATE INDEX idx_levels_order ON levels(order_index);
CREATE INDEX idx_levels_active ON levels(is_active);

CREATE INDEX idx_questions_level ON level_questions(level_id);
CREATE INDEX idx_questions_order ON level_questions(order_index);
CREATE INDEX idx_questions_type ON level_questions(question_type);

CREATE INDEX idx_user_world_progress_user ON user_world_progress(user_id);
CREATE INDEX idx_user_level_progress_user ON user_level_progress(user_id);
CREATE INDEX idx_user_level_progress_level ON user_level_progress(level_id);
CREATE INDEX idx_level_sessions_user ON level_sessions(user_id);
CREATE INDEX idx_level_sessions_level ON level_sessions(level_id);

-- ============================================
-- TRIGGERS
-- ============================================
CREATE TRIGGER update_worlds_updated_at BEFORE UPDATE ON worlds
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_levels_updated_at BEFORE UPDATE ON levels
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON level_questions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_world_progress_updated_at BEFORE UPDATE ON user_world_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_level_progress_updated_at BEFORE UPDATE ON user_level_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to update level counts in world
CREATE OR REPLACE FUNCTION update_world_level_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE worlds SET total_levels = (
    SELECT COUNT(*) FROM levels WHERE world_id = COALESCE(NEW.world_id, OLD.world_id) AND is_active = true
  ) WHERE id = COALESCE(NEW.world_id, OLD.world_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_world_level_count_trigger
AFTER INSERT OR UPDATE OR DELETE ON levels
FOR EACH ROW EXECUTE FUNCTION update_world_level_count();

-- Function to update question counts in level
CREATE OR REPLACE FUNCTION update_level_question_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE levels SET total_questions = (
    SELECT COUNT(*) FROM level_questions WHERE level_id = COALESCE(NEW.level_id, OLD.level_id) AND is_active = true
  ) WHERE id = COALESCE(NEW.level_id, OLD.level_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_level_question_count_trigger
AFTER INSERT OR UPDATE OR DELETE ON level_questions
FOR EACH ROW EXECUTE FUNCTION update_level_question_count();

-- Function to unlock first world for new users
CREATE OR REPLACE FUNCTION unlock_first_world_for_user()
RETURNS TRIGGER AS $$
DECLARE
  first_world_id UUID;
BEGIN
  SELECT id INTO first_world_id FROM worlds WHERE is_active = true ORDER BY order_index ASC LIMIT 1;
  
  IF first_world_id IS NOT NULL THEN
    INSERT INTO user_world_progress (user_id, world_id, unlocked, unlocked_at)
    VALUES (NEW.id, first_world_id, true, NOW())
    ON CONFLICT (user_id, world_id) DO NOTHING;
    
    -- Also unlock the first level of the first world
    INSERT INTO user_level_progress (user_id, level_id, world_id, status)
    SELECT NEW.id, l.id, l.world_id, 'unlocked'
    FROM levels l
    WHERE l.world_id = first_world_id AND l.is_active = true
    ORDER BY l.order_index ASC
    LIMIT 1
    ON CONFLICT (user_id, level_id) DO NOTHING;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER unlock_first_world_on_user_create
AFTER INSERT ON users
FOR EACH ROW EXECUTE FUNCTION unlock_first_world_for_user();
