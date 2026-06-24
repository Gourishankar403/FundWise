import { NewsItem, NewsSummaryItem } from '../types';

// Sample news data - In production, this would come from an API
export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'RBI keeps repo rate unchanged at 6.5%',
    source: 'Mint',
    category: 'Economy',
    timestamp: '2 hours ago',
    date: 'Apr 5, 2024',
    emoji: '📊',
    whatHappened: [
      'The Reserve Bank of India (RBI) decided not to change the interest rate at which it lends money to banks.',
      'This rate remains at 6.5%, the same as before.',
      'This decision means that loan rates for banks and, potentially, for you, might stay the same for now.',
    ],
    whyImportant: 'The repo rate influences the rates on loans like home loans and car loans. Keeping it steady can help manage inflation and support economic growth without making borrowing more expensive.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'Historically, a stable interest rate is often seen as positive for stock markets, as it provides certainty.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Bond yields may remain stable as they are closely linked to interest rates.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Markets may react with cautious optimism, as the decision aligns with expectations.',
      },
    },
    originalUrl: 'https://example.com/rbi-repo-rate',
  },
  {
    id: '2',
    title: 'Sensex rises over 300 points led by IT stocks',
    source: 'Economic Times',
    category: 'Market',
    timestamp: '3 hours ago',
    date: 'Apr 5, 2024',
    emoji: '📈',
    whatHappened: [
      'The Sensex, India\'s main stock market index, went up by more than 300 points.',
      'Technology companies were the main reason for this increase.',
      'Investors showed confidence in IT sector performance.',
    ],
    whyImportant: 'IT stocks represent a significant portion of the Indian market. Their performance often indicates investor confidence in the tech sector and can influence overall market trends.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'Strong performance in IT stocks suggests positive sentiment and could lead to broader market gains.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Minimal direct impact, though strong equity performance might reduce bond demand temporarily.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Positive market sentiment driven by tech sector strength.',
      },
    },
    originalUrl: 'https://example.com/sensex-rises',
  },
  {
    id: '3',
    title: 'Mutual Fund inflows hit 5-month high in March',
    source: 'Moneycontrol',
    category: 'Investing',
    timestamp: '4 hours ago',
    date: 'Apr 4, 2024',
    emoji: '💰',
    whatHappened: [
      'More people invested money in mutual funds during March than in the previous five months.',
      'This shows growing investor confidence in mutual funds.',
      'Systematic Investment Plans (SIPs) saw particularly strong growth.',
    ],
    whyImportant: 'High mutual fund inflows indicate that retail investors are actively participating in the market, which is a sign of financial awareness and market confidence.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'Increased mutual fund inflows typically provide support to equity markets through steady buying.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Debt funds also benefit from increased inflows, providing stability to bond markets.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Very positive - shows retail investor participation and long-term investment mindset.',
      },
    },
    originalUrl: 'https://example.com/mutual-fund-inflows',
  },
  {
    id: '4',
    title: 'Gold prices surge to record high levels',
    source: 'Business Standard',
    category: 'Market',
    timestamp: '5 hours ago',
    date: 'Apr 4, 2024',
    emoji: '🥇',
    whatHappened: [
      'Gold prices reached their highest point ever recorded.',
      'Global economic uncertainty is driving investors towards safe-haven assets.',
      'Both domestic and international gold prices are at peak levels.',
    ],
    whyImportant: 'Gold is traditionally considered a safe investment during uncertain times. Rising gold prices often indicate market volatility or economic concerns.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'High gold prices sometimes indicate risk-off sentiment, which can pressure equity markets.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Safe-haven demand benefits both gold and government bonds.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Mixed - while gold investors benefit, it may signal broader market caution.',
      },
    },
    originalUrl: 'https://example.com/gold-prices',
  },
  {
    id: '5',
    title: 'SEBI introduces new guidelines for ETFs',
    source: 'Mint',
    category: 'Policy',
    timestamp: '6 hours ago',
    date: 'Apr 4, 2024',
    emoji: '📋',
    whatHappened: [
      'The Securities and Exchange Board of India (SEBI) announced new rules for Exchange Traded Funds (ETFs).',
      'These guidelines aim to improve transparency and protect investors.',
      'ETF providers will need to comply with stricter reporting requirements.',
    ],
    whyImportant: 'Better regulations help protect investors and increase confidence in ETFs as an investment option. This can lead to more people investing in these products.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'Improved ETF regulations can increase retail participation in equity markets through ETFs.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Debt ETFs will also benefit from clearer guidelines and increased investor trust.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Positive for long-term market development and investor protection.',
      },
    },
    originalUrl: 'https://example.com/sebi-etf-guidelines',
  },
  {
    id: '6',
    title: 'Tech stocks lead rally in US markets',
    source: 'Economic Times',
    category: 'Market',
    timestamp: '7 hours ago',
    date: 'Apr 3, 2024',
    emoji: '💻',
    whatHappened: [
      'American technology stocks showed strong performance, driving US market indices higher.',
      'Major tech companies reported better-than-expected earnings.',
      'This positive momentum often influences Asian markets, including India.',
    ],
    whyImportant: 'US market performance, especially in tech stocks, often sets the tone for global markets. Strong US tech performance can boost sentiment for Indian IT stocks.',
    marketImpact: {
      equity: {
        title: 'Equity (Stocks)',
        content: 'Positive US tech performance typically supports Indian IT stocks and broader market sentiment.',
      },
      debt: {
        title: 'Debt (Bonds)',
        content: 'Strong equity performance may reduce near-term demand for bonds.',
      },
      sentiment: {
        title: 'Overall Sentiment',
        content: 'Positive global cues support optimistic sentiment in domestic markets.',
      },
    },
    originalUrl: 'https://example.com/us-tech-rally',
  },
];

export const todaySummary: NewsSummaryItem[] = [
  {
    id: '1',
    title: 'RBI holds interest rates steady at 6.5%',
    description: 'Borrowing costs likely to remain stable for now.',
    emoji: '🏦',
    trend: 'neutral',
  },
  {
    id: '2',
    title: 'Sensex jumps, driven by tech companies',
    description: 'Market shows positive momentum, especially in the IT sector.',
    emoji: '📈',
    trend: 'up',
  },
  {
    id: '3',
    title: "India's services sector activity expands",
    description: 'Growth in services indicates a healthy economy.',
    emoji: '🚀',
    trend: 'up',
  },
  {
    id: '4',
    title: 'Global oil prices dip slightly',
    description: "Lower oil prices can be beneficial for India's economy.",
    emoji: '🛢️',
    trend: 'down',
  },
  {
    id: '5',
    title: 'Gold reaches new highs',
    description: 'Investors moving to safe haven assets.',
    emoji: '🥇',
    trend: 'up',
  },
  {
    id: '6',
    title: 'New SEBI regulations for mutual funds',
    description: 'Enhanced transparency and investor protection measures.',
    emoji: '📋',
    trend: 'neutral',
  },
];

// Helper function to get news by ID
export const getNewsById = (id: string): NewsItem | undefined => {
  return newsData.find(news => news.id === id);
};

// Helper function to get news by category
export const getNewsByCategory = (category: string): NewsItem[] => {
  return newsData.filter(news => news.category === category);
};
