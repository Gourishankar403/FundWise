// Supabase Edge Function: bulk-update-nav-runner
// Orchestrates the paginated bulk-update-nav function to process
// ALL tracked mutual funds in one go (in batches).
// Intended to be triggered daily via pg_cron at 5:00 AM IST.

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface BulkUpdateResponse {
    success: boolean
    processed: number
    failed: number
    offset: number
    nextOffset?: number
    hasMore?: boolean
    complete?: boolean
    error?: string
}

function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

Deno.serve(async (req) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')
        const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

        if (!supabaseUrl) {
            throw new Error('Missing SUPABASE_URL environment variable')
        }

        if (!serviceKey) {
            throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable')
        }

        // Get authorization from incoming request, fallback to service key
        const authHeader = req.headers.get('authorization')
        const apiKeyHeader = req.headers.get('apikey')
        
        // Use the incoming auth if available, otherwise use service key
        const invokeKey = authHeader?.replace('Bearer ', '') || apiKeyHeader || serviceKey

        const functionUrl = `${supabaseUrl}/functions/v1/bulk-update-nav`

        let offset = 0
        const limit = 1000 // Keep at 1000 (Supabase max per query)
        let totalProcessed = 0
        let totalFailed = 0
        let iterations = 0
        const maxIterations = 100 // safety guard

        console.log('🚀 Starting full bulk NAV run via bulk-update-nav...')

        while (iterations < maxIterations) {
            console.log(`📦 Calling bulk-update-nav with offset=${offset}, limit=${limit}`)

            const resp = await fetch(functionUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${invokeKey}`,
                    'apikey': invokeKey,
                },
                body: JSON.stringify({ offset, limit }),
            })

            if (!resp.ok) {
                const text = await resp.text()
                console.error('bulk-update-nav HTTP error:', resp.status, resp.statusText, text)
                throw new Error(`bulk-update-nav failed with status ${resp.status}`)
            }

            const data = (await resp.json()) as BulkUpdateResponse

            totalProcessed += data.processed ?? 0
            totalFailed += data.failed ?? 0

            console.log(
                `✅ Batch done: processed=${data.processed ?? 0}, failed=${data.failed ?? 0}, offset=${data.offset}, hasMore=${data.hasMore}`
            )

            // Determine if we're done
            const hasMore = data.hasMore ?? !data.complete
            if (!hasMore) {
                console.log('🎉 bulk-update-nav reports no more funds to process. Stopping.')
                break
            }

            // Move to next offset
            if (typeof data.nextOffset === 'number') {
                offset = data.nextOffset
            } else {
                offset = offset + limit
            }

            iterations++

            // Reduced delay for faster processing
            await sleep(500)
        }

        const completed = iterations < maxIterations

        console.log('📊 Full bulk NAV run summary:')
        console.log(`   ✅ Total processed: ${totalProcessed}`)
        console.log(`   ❌ Total failed: ${totalFailed}`)
        console.log(`   🔁 Iterations: ${iterations}`)
        console.log(`   🟢 Completed: ${completed}`)

        return new Response(
            JSON.stringify({
                success: completed,
                totalProcessed,
                totalFailed,
                iterations,
                completed,
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            }
        )
    } catch (error) {
        console.error('❌ bulk-update-nav-runner failed:', error)

        return new Response(
            JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 500,
            }
        )
    }
})
