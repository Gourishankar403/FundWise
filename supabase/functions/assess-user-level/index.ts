// Supabase Edge Function: Assess User Level
// Uses OpenAI to intelligently determine which world a user should start in
// based on their quiz performance, not static thresholds

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface QuizAnswer {
  worldId: string;
  questionId: string;
  isCorrect: boolean;
  timeTaken: number; // milliseconds
}

interface AssessmentRequest {
  userId: string;
  answers: QuizAnswer[];
}

interface WorldScore {
  worldId: string;
  worldName: string;
  worldOrderIndex: number;
  score: number;
  correctCount: number;
  totalCount: number;
  avgTime: number;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    const { userId, answers }: AssessmentRequest = await req.json();

    if (!userId || !answers || answers.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Missing userId or answers' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // ──────────────────────────────────────────────
    // 1. Get all worlds info for context
    // ──────────────────────────────────────────────
    const { data: worlds, error: worldsError } = await supabaseClient
      .from('worlds')
      .select('id, name, display_name, description, order_index')
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (worldsError) throw worldsError;
    if (!worlds || worlds.length === 0) throw new Error('No worlds found');

    // Build a world lookup
    const worldMap = new Map(worlds.map(w => [w.id, w]));

    // ──────────────────────────────────────────────
    // 2. Calculate per-world scores
    // ──────────────────────────────────────────────
    const worldScoresMap: Map<string, WorldScore> = new Map();

    for (const answer of answers) {
      if (!worldScoresMap.has(answer.worldId)) {
        const world = worldMap.get(answer.worldId);
        worldScoresMap.set(answer.worldId, {
          worldId: answer.worldId,
          worldName: world?.display_name || 'Unknown',
          worldOrderIndex: world?.order_index ?? 99,
          score: 0,
          correctCount: 0,
          totalCount: 0,
          avgTime: 0,
        });
      }

      const ws = worldScoresMap.get(answer.worldId)!;
      ws.totalCount++;
      if (answer.isCorrect) {
        ws.correctCount++;
      }
      ws.avgTime += answer.timeTaken;
    }

    // Finalize scores
    const worldScoresArray: WorldScore[] = [];
    for (const [_, ws] of worldScoresMap) {
      ws.avgTime = ws.avgTime / ws.totalCount;
      ws.score = (ws.correctCount / ws.totalCount) * 100;
      worldScoresArray.push(ws);
    }

    // Sort by world order
    worldScoresArray.sort((a, b) => a.worldOrderIndex - b.worldOrderIndex);

    const overallScore = worldScoresArray.reduce((sum, ws) => sum + ws.score, 0) / worldScoresArray.length;
    const totalCorrect = answers.filter(a => a.isCorrect).length;
    const totalQuestions = answers.length;

    // ──────────────────────────────────────────────
    // 3. Use LLM to determine recommended world
    // ──────────────────────────────────────────────
    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    
    let recommendedWorldIndex = 0;
    let personalizedMessage = '';

    if (openaiApiKey) {
      try {
        const worldsDescription = worlds.map(w => 
          `World ${w.order_index + 1}: "${w.display_name}" - ${w.description || 'No description'}`
        ).join('\n');

        const performanceBreakdown = worldScoresArray.map(ws =>
          `- ${ws.worldName} (World ${ws.worldOrderIndex + 1}): ${ws.correctCount}/${ws.totalCount} correct (${Math.round(ws.score)}%), avg response time ${Math.round(ws.avgTime / 1000)}s`
        ).join('\n');

        const prompt = `You are an educational placement advisor for a financial literacy app called FundLingo. 
The app teaches investing and personal finance through ${worlds.length} themed worlds, ordered from beginner to advanced.

Here are the worlds:
${worldsDescription}

A user just completed an assessment quiz. Here is their performance:
- Overall score: ${Math.round(overallScore)}% (${totalCorrect}/${totalQuestions} correct)
- Per-world breakdown:
${performanceBreakdown}

Based on this performance, determine which world (by order number, 1 to ${worlds.length}) the user should START from. 

IMPORTANT RULES:
- A score of 80%+ on a world's questions means the user has MASTERED that world's content and should be placed BEYOND it
- Look at WHICH worlds they scored well on vs poorly on — this tells you what they know vs what they need to learn
- If they scored well on earlier worlds but poorly on later ones, place them at the first world they struggled with
- If they scored well on ALL worlds (80%+), place them at world ${Math.min(worlds.length, 7)} or higher
- If they scored 50-80%, they have partial knowledge of that world — start them there
- Consider response time: fast + correct = confident mastery, slow + correct = still learning

Respond in EXACTLY this JSON format (no markdown, no code blocks):
{"recommendedWorld": <number 1-${worlds.length}>, "message": "<personalized 1-2 sentence encouragement message with emoji>"}`;

        const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${openaiApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: 'You are a precise educational placement advisor. Always respond with valid JSON only, no markdown formatting.' },
              { role: 'user', content: prompt },
            ],
            temperature: 0.3,
            max_tokens: 200,
          }),
        });

        if (openaiResponse.ok) {
          const openaiData = await openaiResponse.json();
          const content = openaiData.choices?.[0]?.message?.content?.trim();
          
          if (content) {
            // Parse LLM response — handle potential markdown wrapping
            let cleanContent = content;
            if (cleanContent.startsWith('```')) {
              cleanContent = cleanContent.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
            }
            
            const parsed = JSON.parse(cleanContent);
            const worldNum = parseInt(parsed.recommendedWorld);
            
            if (worldNum >= 1 && worldNum <= worlds.length) {
              recommendedWorldIndex = worldNum - 1; // Convert to 0-indexed
              personalizedMessage = parsed.message || '';
            }
          }
        } else {
          console.error('OpenAI API error:', await openaiResponse.text());
        }
      } catch (llmError) {
        console.error('LLM placement error, falling back:', llmError);
      }
    }

    // ──────────────────────────────────────────────
    // 4. Fallback: smart rule-based placement if LLM fails
    // ──────────────────────────────────────────────
    if (!personalizedMessage) {
      // Find the first world where the user scored < 70% (that's where they should start)
      const sortedByOrder = [...worldScoresArray].sort((a, b) => a.worldOrderIndex - b.worldOrderIndex);
      
      let placementFound = false;
      for (const ws of sortedByOrder) {
        if (ws.score < 70) {
          // User struggled here — this is their starting point
          recommendedWorldIndex = ws.worldOrderIndex;
          placementFound = true;
          break;
        }
      }
      
      if (!placementFound) {
        // User scored 70%+ on everything — place near the end
        if (overallScore >= 90) {
          recommendedWorldIndex = Math.min(worlds.length - 1, 8); // World 9-10
        } else if (overallScore >= 80) {
          recommendedWorldIndex = Math.min(worlds.length - 1, 6); // World 7-8
        } else {
          recommendedWorldIndex = Math.min(worlds.length - 1, 4); // World 5-6
        }
      }

      personalizedMessage = getFallbackMessage(overallScore);
    }

    const recommendedWorld = worlds[Math.min(recommendedWorldIndex, worlds.length - 1)];

    // ──────────────────────────────────────────────
    // 5. Store result & unlock worlds
    // ──────────────────────────────────────────────

    // Store assessment result
    const { error: insertError } = await supabaseClient
      .from('user_assessments')
      .insert({
        user_id: userId,
        answers: answers,
        world_scores: worldScoresArray,
        overall_score: overallScore,
        recommended_world_id: recommendedWorld.id,
        completed_at: new Date().toISOString(),
      });

    if (insertError) {
      console.error('Error storing assessment:', insertError);
    }

    // Unlock all worlds up to and including the recommended one
    for (const world of worlds) {
      if (world.order_index <= recommendedWorld.order_index) {
        await supabaseClient
          .from('user_world_progress')
          .upsert({
            user_id: userId,
            world_id: world.id,
            unlocked: true,
            unlocked_at: new Date().toISOString(),
          }, { onConflict: 'user_id,world_id' });
      }
    }

    // Unlock first level of recommended world
    const { data: firstLevel } = await supabaseClient
      .from('levels')
      .select('id')
      .eq('world_id', recommendedWorld.id)
      .eq('is_active', true)
      .order('order_index', { ascending: true })
      .limit(1)
      .single();

    if (firstLevel) {
      await supabaseClient
        .from('user_level_progress')
        .upsert({
          user_id: userId,
          level_id: firstLevel.id,
          world_id: recommendedWorld.id,
          status: 'unlocked',
        }, { onConflict: 'user_id,level_id' });
    }

    // ──────────────────────────────────────────────
    // 6. Return response
    // ──────────────────────────────────────────────
    return new Response(
      JSON.stringify({
        success: true,
        overallScore,
        worldScores: worldScoresArray,
        recommendedWorld: {
          id: recommendedWorld.id,
          name: recommendedWorld.name,
          displayName: recommendedWorld.display_name,
          orderIndex: recommendedWorld.order_index,
        },
        message: personalizedMessage,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in assess-user-level:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function getFallbackMessage(score: number): string {
  if (score <= 30) {
    return "🌱 Great start! Let's build your financial knowledge from the ground up — you'll be amazed how fast you learn!";
  } else if (score <= 50) {
    return "🌿 You've got some solid basics! Let's fill in the gaps and take your knowledge to the next level.";
  } else if (score <= 70) {
    return "🌳 Nice work! You understand the fundamentals well. Time to tackle some intermediate concepts!";
  } else if (score <= 85) {
    return "🚀 Impressive knowledge! We're placing you ahead so you can dive into the advanced topics you're ready for.";
  } else {
    return "🏆 Outstanding! You clearly know your stuff. Let's explore the most advanced financial strategies together!";
  }
}
