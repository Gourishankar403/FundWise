# News Data Structure

This folder contains the data for the news feature.

## Files

- `newsData.ts` - Contains sample news data and helper functions

## Updating News

To update the news daily:

1. Open `src/data/newsData.ts`
2. Update the `newsData` array with new news items
3. Update the `todaySummary` array with today's summary items

Each news item should include:
- `id` - Unique identifier
- `title` - News headline
- `source` - Source publication
- `category` - One of: Economy, Market, Investing, Policy, Banking
- `timestamp` - Relative time (e.g., "2 hours ago")
- `date` - Full date (e.g., "Apr 5, 2024")
- `emoji` - Relevant emoji
- `whatHappened` - Array of bullet points explaining the news
- `whyImportant` - Explanation of why this matters
- `marketImpact` - Object with equity, debt, and sentiment analysis
- `originalUrl` (optional) - Link to original article

## Example

```typescript
{
  id: '1',
  title: 'RBI keeps repo rate unchanged at 6.5%',
  source: 'Mint',
  category: 'Economy',
  timestamp: '2 hours ago',
  date: 'Apr 5, 2024',
  emoji: '📊',
  whatHappened: [
    'Point 1',
    'Point 2',
  ],
  whyImportant: 'Explanation...',
  marketImpact: {
    equity: { title: 'Equity (Stocks)', content: 'Impact...' },
    debt: { title: 'Debt (Bonds)', content: 'Impact...' },
    sentiment: { title: 'Overall Sentiment', content: 'Impact...' },
  },
}
```
