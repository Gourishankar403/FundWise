-- ============================================
-- ADD INTRO SLIDES TO LEVELS TABLE
-- Story slides shown before questions start
-- ============================================

-- Step 1: Add intro_slides column to levels table
ALTER TABLE levels ADD COLUMN IF NOT EXISTS intro_slides JSONB DEFAULT '[]'::jsonb;

-- ============================================
-- LEVEL 1: Why Mutual Funds Exist - INTRO SLIDES
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Before we talk about money...",
    "subtitle": "Let'\''s talk about fear.",
    "content": "Most people don'\''t fear losing money.\nThey fear not understanding what'\''s happening to their money.",
    "mascot_pose": "thinker",
    "accent_color": "#4CAF50",
    "icon": "💭"
  },
  {
    "title": "Imagine this...",
    "subtitle": "The Real Problem",
    "content": "You save for months.\nYou finally invest in ONE company.\nThe market falls.\nYou panic.\nYou sell at a loss.",
    "highlights": ["That panic doesn'\''t come from loss.", "It comes from lack of structure."],
    "mascot_pose": "guide2",
    "accent_color": "#FF6B6B",
    "icon": "😰"
  },
  {
    "title": "3 Big Problems",
    "subtitle": "Early investors faced these",
    "content": "Before mutual funds, regular people had:",
    "bullets": ["Limited money to invest", "Limited knowledge of markets", "Limited time to research"],
    "mascot_pose": "professor1",
    "accent_color": "#FFB703",
    "icon": "🔍"
  },
  {
    "title": "The Big Idea",
    "subtitle": "Someone asked a simple question",
    "content": "What if many people invest TOGETHER instead of alone?",
    "highlights": ["Instead of ₹10,000 in one company...", "What if ₹10,000 was spread across 50 companies?"],
    "bullets": ["One company failing doesn'\''t destroy everything", "Growth is smoother", "Decisions are more rational"],
    "mascot_pose": "cheerleader",
    "accent_color": "#4CAF50",
    "icon": "💡"
  },
  {
    "title": "What Actually Happens",
    "subtitle": "When you invest in a mutual fund",
    "content": "",
    "bullets": ["Your money goes into a common pool", "That pool buys many assets", "You receive units, not stocks", "Your ownership = proportion of units"],
    "highlights": ["You are not alone anymore.", "You are part of a system."],
    "mascot_pose": "guide2",
    "accent_color": "#2196F3",
    "icon": "🎯"
  }
]'::jsonb
WHERE id = 'b1111111-1111-1111-1111-111111111111';

-- ============================================
-- LEVEL 2: Who Runs the Mutual Fund? - INTRO SLIDES
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Now pause for a second.",
    "subtitle": "The Trust Question",
    "content": "Thousands of people give money to one fund.\nThat requires trust.\n\nSo who do we trust?",
    "highlights": ["Not emotions.", "Not guesses.", "Not social media.", "We trust process + professionals."],
    "mascot_pose": "thinker",
    "accent_color": "#9C27B0",
    "icon": "🤔"
  },
  {
    "title": "Who is a Fund Manager?",
    "subtitle": "Not a stock picker playing a game",
    "content": "A fund manager is a trained professional who:",
    "bullets": ["Studies financial statements", "Tracks industries", "Monitors risks", "Follows strict rules"],
    "highlights": ["Every fund has a written objective.", "The manager MUST follow it."],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "🧑‍💼"
  },
  {
    "title": "You vs The Manager",
    "subtitle": "Clear separation of roles",
    "content": "",
    "two_columns": {
      "left_title": "👤 You (Investor)",
      "left_items": ["Choose the fund", "Decide how much & when", "Set your goal"],
      "right_title": "🧑‍💼 Manager",
      "right_items": ["Executes the strategy", "Selects assets", "Rebalances portfolio"]
    },
    "highlights": ["You control the direction.", "Manager controls the vehicle."],
    "mascot_pose": "guide2",
    "accent_color": "#FF9800",
    "icon": "⚖️"
  },
  {
    "title": "Why This Structure?",
    "subtitle": "Rules protect you",
    "content": "If managers acted freely, chaos would happen.",
    "bullets": ["Rules protect investors", "Objectives prevent misuse", "Regulations ensure discipline"],
    "highlights": ["That'\''s why mutual funds are structured this way."],
    "mascot_pose": "zen master",
    "accent_color": "#4CAF50",
    "icon": "🛡️"
  }
]'::jsonb
WHERE id = 'b1111111-1111-1111-1111-111111111112';

-- ============================================
-- LEVEL 3: Understanding NAV - INTRO SLIDES
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Price triggers emotion.",
    "subtitle": "Why Price Confuses People",
    "content": "Stock prices jump every second.\nPeople panic.\nPeople chase.\n\nMutual funds slow this down.",
    "highlights": ["They have ONE price per day."],
    "mascot_pose": "thinker",
    "accent_color": "#E91E63",
    "icon": "📊"
  },
  {
    "title": "NAV Explained Simply",
    "subtitle": "Net Asset Value",
    "content": "NAV = Value of everything the fund owns\n÷ Total units",
    "highlights": ["That'\''s it. No secret."],
    "bullets": ["NAV changes because markets change", "NAV changes because asset values change", "NAV is calculated once per day"],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "💹"
  },
  {
    "title": "The Critical Insight",
    "subtitle": "NAV ≠ Quality",
    "content": "A ₹10 fund and a ₹100 fund can be IDENTICAL in quality.",
    "highlights": ["NAV does NOT tell:", "How good a fund is", "How risky it is"],
    "bullets": ["It ONLY tells today'\''s value per unit", "What matters is % returns over time", "Never judge a fund by its NAV alone"],
    "mascot_pose": "guide2",
    "accent_color": "#FF5722",
    "icon": "⚠️"
  }
]'::jsonb
WHERE id = 'b1111111-1111-1111-1111-111111111113';

-- ============================================
-- LEVEL 4: Types of Mutual Funds - INTRO SLIDES
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Different Goals, Different Funds",
    "subtitle": "People don'\''t invest for the same reason",
    "content": "",
    "bullets": ["Some want growth 📈", "Some want safety 🛡️", "Some want parking 🅿️"],
    "highlights": ["Funds exist to match YOUR goals."],
    "mascot_pose": "guide2",
    "accent_color": "#9C27B0",
    "icon": "🎯"
  },
  {
    "title": "The Three Main Types",
    "subtitle": "Explained like a story",
    "content": "",
    "three_cards": [
      {"emoji": "📈", "title": "Equity", "desc": "Business ownership\nHigher risk, higher growth"},
      {"emoji": "🏦", "title": "Debt", "desc": "Lending money\nLower risk, stable returns"},
      {"emoji": "💵", "title": "Money Market", "desc": "Short-term safety\nLowest risk, quick access"}
    ],
    "mascot_pose": "professor1",
    "accent_color": "#2196F3",
    "icon": "📚"
  },
  {
    "title": "Each Has Its Place",
    "subtitle": "Risk vs Return",
    "content": "No single type is best.\nEach serves a purpose:",
    "bullets": ["Different risk levels", "Different return potential", "Different time horizons"],
    "highlights": ["Choose based on YOUR goal, not someone else'\''s advice."],
    "mascot_pose": "cheerleader",
    "accent_color": "#4CAF50",
    "icon": "✨"
  }
]'::jsonb
WHERE id = 'b1111111-1111-1111-1111-111111111114';

-- ============================================
-- LEVEL 5: Reality Check - INTRO SLIDES
-- ============================================
UPDATE levels SET intro_slides = '[
  {
    "title": "Let'\''s be honest.",
    "subtitle": "The Real Talk",
    "content": "If someone says mutual funds are perfect...\nthey'\''re lying.",
    "highlights": ["Mutual funds are TOOLS.", "Tools work only when used correctly."],
    "mascot_pose": "zen master",
    "accent_color": "#F44336",
    "icon": "🎭"
  },
  {
    "title": "The Good Stuff ✅",
    "subtitle": "Why mutual funds work",
    "content": "",
    "bullets": ["Diversification = smoother journey", "Professional management = expertise", "Accessibility = start with just ₹500", "Regulation = your money is protected"],
    "mascot_pose": "cheerleader",
    "accent_color": "#4CAF50",
    "icon": "👍"
  },
  {
    "title": "The Honest Truth ⚠️",
    "subtitle": "What nobody tells you",
    "content": "",
    "bullets": ["Fees reduce your returns", "Markets WILL fluctuate", "Patience is REQUIRED", "No guarantees, ever"],
    "mascot_pose": "professor1",
    "accent_color": "#FF9800",
    "icon": "👎"
  },
  {
    "title": "The Trade-Off",
    "subtitle": "Is it worth it?",
    "content": "For most people, the trade-off IS worth it.",
    "highlights": ["Used correctly ✅", "Understood properly ✅", "Given time ✅"],
    "bullets": ["Better than savings account for long term", "Better than random stock picking", "Better than doing nothing"],
    "mascot_pose": "guide2",
    "accent_color": "#4CAF50",
    "icon": "⚖️"
  }
]'::jsonb
WHERE id = 'b1111111-1111-1111-1111-111111111115';

-- ============================================
-- VERIFICATION
-- ============================================
-- SELECT id, display_name, jsonb_array_length(intro_slides) as slide_count
-- FROM levels
-- WHERE world_id = 'a1111111-1111-1111-1111-111111111111'
-- ORDER BY order_index;
