# Switch Finny to Gemini API

The goal is to fix the `insufficient_quota` error by completely transitioning Finny's chat generation to Google Gemini using your new free API key, while safely bypassing the OpenAI embedding step for News summaries.

## User Review Required
No major architectural changes, just a backend code update.

## Proposed Changes

### `c:\FundWise\FundWise-main\supabase\functions\finny-rag\index.ts`
- **[MODIFY]** Rewrite `buildStreamResponse` to call Google Gemini's REST API (`generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent?alt=sse`) instead of OpenAI.
- **[MODIFY]** Update the SSE parsing logic to parse Gemini's data structure (`candidates[0].content.parts[0].text`) and convert it back to the `type: 'token'` format the mobile app expects.
- **[MODIFY]** Update the Main Handler to skip `getEmbedding` entirely if the intent is `news`, guaranteeing that the News summarization runs 100% free without hitting the database for embeddings.
- **[MODIFY]** Read `GEMINI_API_KEY` from the environment.

### `.env`
- **[MODIFY]** Add `GEMINI_API_KEY=AQ.Ab8RN6K5p58qvb62ZcGCmkx5MJYAEnqIYchltXdNy-Lrmg8T4w`

## Verification Plan
- Run `npx supabase secrets set` to push the new Gemini key to the live server.
- Run `npx supabase functions deploy finny-rag` to push the updated edge function code.
- You can then test the "Ask Finny" button in the News tab, which will now use Gemini for free generation!
