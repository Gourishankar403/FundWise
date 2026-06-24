-- ============================================
-- COMPLETE SEED DATA FOR FUNDLINGO
-- Sample data for all tables
-- ============================================

-- ============================================
-- 1. CATEGORIES
-- ============================================
INSERT INTO categories (name, display_name, description, icon, color, order_index) VALUES
('basics', 'Financial Basics', 'Learn the fundamental concepts of finance', '📚', '#3B82F6', 1),
('stocks', 'Stock Market', 'Understanding stocks and equity investments', '📈', '#10B981', 2),
('mutual_funds', 'Mutual Funds', 'Explore mutual funds and SIP investments', '💼', '#8B5CF6', 3),
('bonds', 'Bonds & Fixed Income', 'Learn about bonds and fixed income securities', '🎯', '#F59E0B', 4),
('insurance', 'Insurance', 'Understanding different types of insurance', '🛡️', '#EF4444', 5),
('tax', 'Tax Planning', 'Tax-saving strategies and planning', '💰', '#06B6D4', 6),
('retirement', 'Retirement Planning', 'Planning for your retirement', '🏖️', '#EC4899', 7),
('crypto', 'Cryptocurrency', 'Introduction to digital currencies', '₿', '#F97316', 8);

-- ============================================
-- 2. LESSONS
-- ============================================
INSERT INTO lessons (category_id, title, description, difficulty, content, duration_minutes, xp_reward, coins_reward, order_index, thumbnail_url) 
SELECT 
  c.id,
  'Introduction to Finance',
  'Learn the basic concepts of personal finance and money management',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Welcome to the world of finance! Understanding money is crucial for your future."},
    {"type": "bullet_points", "items": ["What is money?", "Saving vs Spending", "Needs vs Wants", "Budgeting Basics"]},
    {"type": "example", "content": "If you earn ₹1000, saving ₹200 means you are saving 20% of your income!"}
  ]}'::jsonb,
  15,
  10,
  5,
  1,
  'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e'
FROM categories c WHERE c.name = 'basics';

INSERT INTO lessons (category_id, title, description, difficulty, content, duration_minutes, xp_reward, coins_reward, order_index) 
SELECT 
  c.id,
  'What are Stocks?',
  'Understanding the basics of stock market and ownership',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Stocks represent ownership in a company. When you buy a stock, you become a part-owner!"},
    {"type": "bullet_points", "items": ["Company ownership", "Share prices", "Stock exchanges", "NSE and BSE"]},
    {"type": "example", "content": "If Reliance has 1000 shares and you own 10, you own 1% of the company!"}
  ]}'::jsonb,
  20,
  15,
  8,
  2
FROM categories c WHERE c.name = 'stocks';

INSERT INTO lessons (category_id, title, description, difficulty, content, duration_minutes, xp_reward, coins_reward, order_index) 
SELECT 
  c.id,
  'Understanding Mutual Funds',
  'Learn how mutual funds work and their benefits',
  'intermediate',
  '{"sections": [
    {"type": "text", "content": "Mutual funds pool money from many investors to invest in various assets."},
    {"type": "bullet_points", "items": ["Professional management", "Diversification", "SIP investments", "NAV explained"]},
    {"type": "example", "content": "Instead of buying 50 different stocks, you can buy one mutual fund that holds all 50!"}
  ]}'::jsonb,
  25,
  20,
  10,
  3
FROM categories c WHERE c.name = 'mutual_funds';

INSERT INTO lessons (category_id, title, description, difficulty, content, duration_minutes, xp_reward, coins_reward, order_index) 
SELECT 
  c.id,
  'The Power of Compounding',
  'Learn how your money can grow exponentially over time',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Compounding is earning returns on your returns - the eighth wonder of the world!"},
    {"type": "bullet_points", "items": ["Interest on interest", "Time is your friend", "Starting early matters", "Patience pays"]},
    {"type": "example", "content": "₹10,000 at 10% annual return becomes ₹67,275 in 20 years!"}
  ]}'::jsonb,
  18,
  15,
  8,
  4
FROM categories c WHERE c.name = 'basics';

INSERT INTO lessons (category_id, title, description, difficulty, content, duration_minutes, xp_reward, coins_reward, order_index) 
SELECT 
  c.id,
  'Risk and Return',
  'Understanding the relationship between risk and potential returns',
  'intermediate',
  '{"sections": [
    {"type": "text", "content": "Higher returns usually come with higher risks. Learn to balance both!"},
    {"type": "bullet_points", "items": ["Risk types", "Risk tolerance", "Diversification", "Risk-reward balance"]},
    {"type": "example", "content": "FDs give 6-7% safely, while stocks can give 12-15% but with volatility."}
  ]}'::jsonb,
  22,
  20,
  10,
  5
FROM categories c WHERE c.name = 'basics';

-- ============================================
-- 3. QUIZZES
-- ============================================
INSERT INTO quizzes (lesson_id, title, description, questions, passing_score, xp_reward, coins_reward, difficulty)
SELECT 
  l.id,
  'Finance Basics Quiz',
  'Test your knowledge of financial fundamentals',
  '[
    {
      "question": "What is the recommended percentage of income to save?",
      "options": ["5%", "10-20%", "50%", "100%"],
      "correct": 1,
      "explanation": "Financial experts recommend saving 10-20% of your income for a healthy financial future."
    },
    {
      "question": "Which is a need, not a want?",
      "options": ["Latest smartphone", "Designer clothes", "Food and shelter", "Gaming console"],
      "correct": 2,
      "explanation": "Food and shelter are basic needs essential for survival."
    },
    {
      "question": "What does budgeting help with?",
      "options": ["Making more money", "Tracking expenses", "Avoiding taxes", "Getting loans"],
      "correct": 1,
      "explanation": "Budgeting helps track where your money goes and plan better."
    },
    {
      "question": "What is compound interest?",
      "options": ["Interest on principal only", "Interest on interest + principal", "Bank charges", "Loan fee"],
      "correct": 1,
      "explanation": "Compound interest is earning interest on both your principal and accumulated interest."
    }
  ]'::jsonb,
  75,
  15,
  10,
  'easy'
FROM lessons l WHERE l.title = 'Introduction to Finance';

INSERT INTO quizzes (lesson_id, title, description, questions, passing_score, xp_reward, coins_reward, difficulty)
SELECT 
  l.id,
  'Stock Market Basics Quiz',
  'Test your understanding of stocks',
  '[
    {
      "question": "What does buying a stock make you?",
      "options": ["A lender to the company", "An owner of the company", "A customer", "An employee"],
      "correct": 1,
      "explanation": "Buying stock makes you a part-owner (shareholder) of the company."
    },
    {
      "question": "Where are stocks bought and sold in India?",
      "options": ["Banks", "Post offices", "NSE and BSE", "RBI"],
      "correct": 2,
      "explanation": "NSE (National Stock Exchange) and BSE (Bombay Stock Exchange) are India main stock exchanges."
    },
    {
      "question": "What causes stock prices to change?",
      "options": ["Weather", "Supply and demand", "Government orders", "Company colors"],
      "correct": 1,
      "explanation": "Stock prices change based on supply (sellers) and demand (buyers)."
    }
  ]'::jsonb,
  70,
  15,
  10,
  'easy'
FROM lessons l WHERE l.title = 'What are Stocks?';

-- ============================================
-- 4. NEWS ARTICLES
-- ============================================
INSERT INTO news_articles (title, summary, content, category, source, author, tags, published_at) VALUES
(
  'Sensex Hits New All-Time High',
  'Indian stock market reaches historic milestone as Sensex crosses 75,000',
  'The Indian stock market witnessed a historic moment today as the BSE Sensex crossed the 75,000 mark for the first time. This surge is attributed to strong corporate earnings, positive global cues, and robust domestic economic indicators. Financial experts suggest that sustained economic growth and favorable monetary policies are driving investor confidence. However, they also caution investors to maintain a balanced portfolio and not get carried away by market euphoria.',
  'market',
  'Economic Times',
  'Rajesh Kumar',
  ARRAY['sensex', 'stock market', 'india', 'milestone'],
  NOW() - INTERVAL '1 day'
),
(
  'RBI Maintains Repo Rate',
  'Reserve Bank of India keeps key policy rates unchanged in latest review',
  'The Reserve Bank of Indias Monetary Policy Committee has decided to keep the repo rate unchanged at 6.5% in its latest bi-monthly review. The central bank maintained its stance on withdrawal of accommodation, citing controlled inflation and robust economic growth. Governor Shaktikanta Das emphasized the need to remain vigilant about inflation while supporting growth. This decision impacts EMI rates, fixed deposits, and overall borrowing costs in the economy.',
  'economy',
  'Business Standard',
  'Priya Sharma',
  ARRAY['rbi', 'repo rate', 'monetary policy', 'inflation'],
  NOW() - INTERVAL '2 days'
),
(
  'Tech Stocks Rally on AI Boom',
  'Technology sector sees significant gains as AI adoption accelerates',
  'Indian technology stocks witnessed a strong rally this week, with the Nifty IT index gaining over 5%. This surge is primarily driven by increased adoption of artificial intelligence and machine learning solutions across industries. Major IT companies like TCS, Infosys, and Wipro reported strong order books and positive guidance. Analysts believe the AI revolution presents a multi-year growth opportunity for Indian IT firms, as global companies increase their technology spending.',
  'stocks',
  'Mint',
  'Amit Verma',
  ARRAY['tech stocks', 'ai', 'it sector', 'tcs', 'infosys'],
  NOW() - INTERVAL '3 days'
),
(
  'Gold Prices Surge Amid Global Uncertainty',
  'Safe haven assets gain as investors seek stability',
  'Gold prices have surged to new highs, crossing ₹65,000 per 10 grams, as global economic uncertainty prompts investors to seek safe-haven assets. Geopolitical tensions, inflation concerns, and expectations of interest rate cuts by major central banks have contributed to golds appeal. Financial advisors recommend maintaining 10-15% portfolio allocation to gold through physical gold, gold ETFs, or Sovereign Gold Bonds for diversification and risk management.',
  'commodities',
  'Financial Express',
  'Sneha Patel',
  ARRAY['gold', 'commodities', 'safe haven', 'investment'],
  NOW() - INTERVAL '4 days'
),
(
  'Mutual Fund SIPs Cross ₹15,000 Crore Monthly',
  'Systematic Investment Plans continue to attract retail investors',
  'Systematic Investment Plans (SIPs) in mutual funds have crossed ₹15,000 crore in monthly contributions, marking a new record. This reflects growing financial awareness and disciplined investing among retail investors. The mutual fund industry has seen consistent growth in SIP accounts, now exceeding 7 crore folios. Experts attribute this trend to increased financial literacy, digital adoption, and the long-term wealth creation potential of equity markets through systematic investing.',
  'mutual_funds',
  'Money Control',
  'Karthik Reddy',
  ARRAY['sip', 'mutual funds', 'retail investors', 'wealth'],
  NOW() - INTERVAL '5 days'
);

-- ============================================
-- 5. ACHIEVEMENTS
-- ============================================
INSERT INTO achievements (name, description, icon, category, xp_reward, coins_reward, criteria, rarity, order_index) VALUES
(
  'First Steps',
  'Complete your first lesson',
  '🎯',
  'learning',
  50,
  25,
  '{"type": "lessons_completed", "count": 1}'::jsonb,
  'common',
  1
),
(
  'Knowledge Seeker',
  'Complete 5 lessons',
  '📚',
  'learning',
  100,
  50,
  '{"type": "lessons_completed", "count": 5}'::jsonb,
  'common',
  2
),
(
  'Learning Master',
  'Complete 20 lessons',
  '🎓',
  'learning',
  300,
  150,
  '{"type": "lessons_completed", "count": 20}'::jsonb,
  'rare',
  3
),
(
  'Quiz Novice',
  'Pass your first quiz',
  '✅',
  'quiz',
  50,
  25,
  '{"type": "quizzes_passed", "count": 1}'::jsonb,
  'common',
  4
),
(
  'Quiz Master',
  'Pass 10 quizzes',
  '🏆',
  'quiz',
  200,
  100,
  '{"type": "quizzes_passed", "count": 10}'::jsonb,
  'rare',
  5
),
(
  'Perfect Score',
  'Score 100% on any quiz',
  '⭐',
  'quiz',
  150,
  75,
  '{"type": "perfect_quiz_score", "count": 1}'::jsonb,
  'rare',
  6
),
(
  'Streak Starter',
  'Maintain a 7-day learning streak',
  '🔥',
  'streak',
  150,
  75,
  '{"type": "streak", "days": 7}'::jsonb,
  'rare',
  7
),
(
  'Consistency King',
  'Maintain a 30-day learning streak',
  '👑',
  'streak',
  500,
  250,
  '{"type": "streak", "days": 30}'::jsonb,
  'epic',
  8
),
(
  'News Reader',
  'Read 10 news articles',
  '📰',
  'learning',
  50,
  25,
  '{"type": "news_read", "count": 10}'::jsonb,
  'common',
  9
),
(
  'Portfolio Builder',
  'Add your first stock to portfolio',
  '💼',
  'portfolio',
  100,
  50,
  '{"type": "portfolio_items", "count": 1}'::jsonb,
  'common',
  10
),
(
  'Investor',
  'Have 10 stocks in portfolio',
  '📊',
  'portfolio',
  250,
  125,
  '{"type": "portfolio_items", "count": 10}'::jsonb,
  'rare',
  11
),
(
  'XP Champion',
  'Earn 1000 XP',
  '⭐',
  'learning',
  250,
  125,
  '{"type": "total_xp", "amount": 1000}'::jsonb,
  'rare',
  12
),
(
  'Level 10',
  'Reach level 10',
  '🚀',
  'learning',
  500,
  250,
  '{"type": "level_reached", "level": 10}'::jsonb,
  'epic',
  13
),
(
  'Calculator Pro',
  'Use calculators 20 times',
  '🧮',
  'tools',
  100,
  50,
  '{"type": "calculator_uses", "count": 20}'::jsonb,
  'common',
  14
),
(
  'Early Bird',
  'Complete a lesson before 9 AM',
  '🌅',
  'special',
  100,
  50,
  '{"type": "early_morning_lesson", "count": 1}'::jsonb,
  'rare',
  15
);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- Run these to verify data was inserted correctly:
-- SELECT COUNT(*) as category_count FROM categories;
-- SELECT COUNT(*) as lesson_count FROM lessons;
-- SELECT COUNT(*) as quiz_count FROM quizzes;
-- SELECT COUNT(*) as news_count FROM news_articles;
-- SELECT COUNT(*) as achievement_count FROM achievements;
