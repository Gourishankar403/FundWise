-- ============================================
-- SEED DATA FOR FUNDLINGO
-- ============================================

-- ============================================
-- LESSONS SEED DATA
-- ============================================
INSERT INTO lessons (title, description, category, difficulty, content, xp_reward, order_index) VALUES
(
  'Introduction to Finance',
  'Learn the basic concepts of personal finance and money management',
  'basics',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Welcome to the world of finance! Understanding money is crucial for your future."},
    {"type": "bullet_points", "items": ["What is money?", "Saving vs Spending", "Needs vs Wants"]},
    {"type": "example", "content": "If you earn ₹1000, saving ₹200 means you''re saving 20% of your income!"}
  ]}'::jsonb,
  10,
  1
),
(
  'What are Stocks?',
  'Understanding the basics of stock market and ownership',
  'stocks',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Stocks represent ownership in a company. When you buy a stock, you become a part-owner!"},
    {"type": "bullet_points", "items": ["Company ownership", "Share prices", "Stock exchanges", "NSE and BSE"]},
    {"type": "example", "content": "If Reliance has 1000 shares and you own 10, you own 1% of the company!"}
  ]}'::jsonb,
  15,
  2
),
(
  'Understanding Mutual Funds',
  'Learn how mutual funds work and their benefits',
  'mutual_funds',
  'intermediate',
  '{"sections": [
    {"type": "text", "content": "Mutual funds pool money from many investors to invest in various assets."},
    {"type": "bullet_points", "items": ["Professional management", "Diversification", "SIP investments", "NAV explained"]},
    {"type": "example", "content": "Instead of buying 50 different stocks, you can buy one mutual fund that holds all 50!"}
  ]}'::jsonb,
  20,
  3
),
(
  'The Power of Compounding',
  'Learn how your money can grow exponentially over time',
  'basics',
  'beginner',
  '{"sections": [
    {"type": "text", "content": "Compounding is earning returns on your returns - the eighth wonder of the world!"},
    {"type": "bullet_points", "items": ["Interest on interest", "Time is your friend", "Starting early matters", "Patience pays"]},
    {"type": "example", "content": "₹10,000 at 10% annual return becomes ₹67,275 in 20 years!"}
  ]}'::jsonb,
  15,
  4
),
(
  'Risk and Return',
  'Understanding the relationship between risk and potential returns',
  'basics',
  'intermediate',
  '{"sections": [
    {"type": "text", "content": "Higher returns usually come with higher risks. Learn to balance both!"},
    {"type": "bullet_points", "items": ["Risk types", "Risk tolerance", "Diversification", "Risk-reward balance"]},
    {"type": "example", "content": "FDs give 6-7% safely, while stocks can give 12-15% but with volatility."}
  ]}'::jsonb,
  20,
  5
);

-- ============================================
-- QUIZZES SEED DATA
-- ============================================
INSERT INTO quizzes (lesson_id, title, questions, passing_score, xp_reward)
SELECT 
  id,
  'Introduction to Finance Quiz',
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
    }
  ]'::jsonb,
  70,
  15
FROM lessons WHERE title = 'Introduction to Finance';

INSERT INTO quizzes (lesson_id, title, questions, passing_score, xp_reward)
SELECT 
  id,
  'Stocks Quiz',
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
      "explanation": "NSE (National Stock Exchange) and BSE (Bombay Stock Exchange) are India''s main stock exchanges."
    },
    {
      "question": "What causes stock prices to change?",
      "options": ["Weather", "Supply and demand", "Government orders", "Company colors"],
      "correct": 1,
      "explanation": "Stock prices change based on supply (sellers) and demand (buyers)."
    }
  ]'::jsonb,
  70,
  15
FROM lessons WHERE title = 'What are Stocks?';

-- ============================================
-- NEWS ARTICLES SEED DATA
-- ============================================
INSERT INTO news_articles (title, summary, content, category, source, published_at) VALUES
(
  'Sensex Hits New All-Time High',
  'Indian stock market reaches historic milestone as Sensex crosses 75,000',
  'The Indian stock market witnessed a historic moment today as the BSE Sensex crossed the 75,000 mark for the first time. This surge is attributed to strong corporate earnings, positive global cues, and robust domestic economic indicators. Financial experts suggest that sustained economic growth and favorable monetary policies are driving investor confidence. However, they also caution investors to maintain a balanced portfolio and not get carried away by market euphoria.',
  'market',
  'Economic Times',
  NOW() - INTERVAL '1 day'
),
(
  'RBI Maintains Repo Rate',
  'Reserve Bank of India keeps key policy rates unchanged in latest review',
  'The Reserve Bank of India''s Monetary Policy Committee has decided to keep the repo rate unchanged at 6.5% in its latest bi-monthly review. The central bank maintained its stance on withdrawal of accommodation, citing controlled inflation and robust economic growth. Governor Shaktikanta Das emphasized the need to remain vigilant about inflation while supporting growth. This decision impacts EMI rates, fixed deposits, and overall borrowing costs in the economy.',
  'economy',
  'Business Standard',
  NOW() - INTERVAL '2 days'
),
(
  'Tech Stocks Rally on AI Boom',
  'Technology sector sees significant gains as AI adoption accelerates',
  'Indian technology stocks witnessed a strong rally this week, with the Nifty IT index gaining over 5%. This surge is primarily driven by increased adoption of artificial intelligence and machine learning solutions across industries. Major IT companies like TCS, Infosys, and Wipro reported strong order books and positive guidance. Analysts believe the AI revolution presents a multi-year growth opportunity for Indian IT firms, as global companies increase their technology spending.',
  'stocks',
  'Mint',
  NOW() - INTERVAL '3 days'
),
(
  'Gold Prices Surge Amid Global Uncertainty',
  'Safe haven assets gain as investors seek stability',
  'Gold prices have surged to new highs, crossing ₹65,000 per 10 grams, as global economic uncertainty prompts investors to seek safe-haven assets. Geopolitical tensions, inflation concerns, and expectations of interest rate cuts by major central banks have contributed to gold''s appeal. Financial advisors recommend maintaining 10-15% portfolio allocation to gold through physical gold, gold ETFs, or Sovereign Gold Bonds for diversification and risk management.',
  'commodities',
  'Financial Express',
  NOW() - INTERVAL '4 days'
),
(
  'Mutual Fund SIPs Cross ₹15,000 Crore Monthly',
  'Systematic Investment Plans continue to attract retail investors',
  'Systematic Investment Plans (SIPs) in mutual funds have crossed ₹15,000 crore in monthly contributions, marking a new record. This reflects growing financial awareness and disciplined investing among retail investors. The mutual fund industry has seen consistent growth in SIP accounts, now exceeding 7 crore folios. Experts attribute this trend to increased financial literacy, digital adoption, and the long-term wealth creation potential of equity markets through systematic investing.',
  'mutual_funds',
  'Money Control',
  NOW() - INTERVAL '5 days'
);

-- ============================================
-- ACHIEVEMENTS SEED DATA
-- ============================================
INSERT INTO achievements (name, description, icon, xp_reward, criteria) VALUES
(
  'First Steps',
  'Complete your first lesson',
  '🎯',
  50,
  '{"type": "lessons_completed", "count": 1}'::jsonb
),
(
  'Knowledge Seeker',
  'Complete 5 lessons',
  '📚',
  100,
  '{"type": "lessons_completed", "count": 5}'::jsonb
),
(
  'Quiz Master',
  'Pass 3 quizzes',
  '🏆',
  75,
  '{"type": "quizzes_passed", "count": 3}'::jsonb
),
(
  'Streak Starter',
  'Maintain a 7-day learning streak',
  '🔥',
  150,
  '{"type": "streak", "days": 7}'::jsonb
),
(
  'Investor Mindset',
  'Complete all stock market lessons',
  '📈',
  200,
  '{"type": "category_completed", "category": "stocks"}'::jsonb
),
(
  'News Reader',
  'Read 10 news articles',
  '📰',
  50,
  '{"type": "news_read", "count": 10}'::jsonb
),
(
  'Portfolio Builder',
  'Add your first stock to portfolio',
  '💼',
  100,
  '{"type": "portfolio_items", "count": 1}'::jsonb
),
(
  'XP Champion',
  'Earn 1000 XP',
  '⭐',
  250,
  '{"type": "total_xp", "amount": 1000}'::jsonb
);

-- ============================================
-- SAMPLE USER DATA (for testing)
-- Note: This creates users in the public schema only
-- You'll need to create auth users through Supabase Auth
-- ============================================
-- First, you need to sign up users through the app or Supabase dashboard
-- Then you can add progress for them using their actual UUIDs

-- ============================================
-- SAMPLE PORTFOLIO DATA
-- ============================================
-- Example: INSERT INTO user_portfolio (user_id, stock_symbol, stock_name, quantity, purchase_price, current_price)
-- VALUES ('your-user-uuid', 'RELIANCE', 'Reliance Industries', 10, 2400.00, 2450.00);

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- Run these to verify data was inserted correctly:
-- SELECT COUNT(*) as lesson_count FROM lessons;
-- SELECT COUNT(*) as quiz_count FROM quizzes;
-- SELECT COUNT(*) as news_count FROM news_articles;
-- SELECT COUNT(*) as achievement_count FROM achievements;
