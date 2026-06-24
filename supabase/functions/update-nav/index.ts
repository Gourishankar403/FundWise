// Supabase Edge Function: update-nav
// This function fetches the latest NAV for all tracked mutual funds
// and stores them in Supabase. Designed to run daily at 9am IST via cron.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// CORS headers for the function
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// MFAPI.in base URL - Free Indian Mutual Fund API
const MFAPI_BASE_URL = 'https://api.mfapi.in/mf'

interface MFAPIResponse {
    meta: {
        fund_house: string
        scheme_type: string
        scheme_category: string
        scheme_code: number
        scheme_name: string
    }
    data: Array<{
        date: string
        nav: string
    }>
    status: string
}

interface FundToUpdate {
    scheme_code: string
    scheme_name: string
    scheme_category: string | null
    scheme_type: string | null
}

interface UpdateResult {
    scheme_code: string
    success: boolean
    error?: string
    nav?: number
    nav_date?: string
}

// Parse date from DD-MM-YYYY to YYYY-MM-DD
function parseNavDate(dateStr: string): string {
    const [day, month, year] = dateStr.split('-')
    return `${year}-${month}-${day}`
}

// Fetch latest NAV for a single fund with retry logic
async function fetchFundNav(schemeCode: string, retries = 3): Promise<MFAPIResponse | null> {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}/latest`)

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`)
            }

            const data: MFAPIResponse = await response.json()

            if (data.status === 'SUCCESS' && data.data && data.data.length > 0) {
                return data
            }

            throw new Error('No NAV data in response')
        } catch (error) {
            console.error(`Attempt ${attempt} failed for scheme ${schemeCode}:`, error)

            if (attempt < retries) {
                // Wait before retrying (exponential backoff)
                await new Promise(resolve => setTimeout(resolve, 1000 * attempt))
            }
        }
    }

    return null
}

// Process funds in batches to avoid rate limiting
async function processFundsInBatches(
    funds: FundToUpdate[],
    supabase: any,
    batchSize = 5,
    delayMs = 500
): Promise<UpdateResult[]> {
    const results: UpdateResult[] = []

    for (let i = 0; i < funds.length; i += batchSize) {
        const batch = funds.slice(i, i + batchSize)

        // Process batch concurrently
        const batchPromises = batch.map(async (fund): Promise<UpdateResult> => {
            try {
                const navData = await fetchFundNav(fund.scheme_code)

                if (!navData) {
                    return {
                        scheme_code: fund.scheme_code,
                        success: false,
                        error: 'Failed to fetch NAV after retries'
                    }
                }

                const latestNav = navData.data[0]
                const navValue = parseFloat(latestNav.nav)
                const navDate = parseNavDate(latestNav.date)

                // Upsert to database using our helper function
                const { error } = await supabase.rpc('upsert_nav', {
                    p_scheme_code: fund.scheme_code,
                    p_scheme_name: navData.meta.scheme_name || fund.scheme_name,
                    p_scheme_category: navData.meta.scheme_category || fund.scheme_category,
                    p_scheme_type: navData.meta.scheme_type || fund.scheme_type,
                    p_nav: navValue,
                    p_nav_date: navDate
                })

                if (error) {
                    throw new Error(`Database error: ${error.message}`)
                }

                console.log(`✅ Updated ${fund.scheme_code}: NAV ${navValue} on ${navDate}`)

                return {
                    scheme_code: fund.scheme_code,
                    success: true,
                    nav: navValue,
                    nav_date: navDate
                }
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : 'Unknown error'
                console.error(`❌ Failed ${fund.scheme_code}:`, errorMessage)

                return {
                    scheme_code: fund.scheme_code,
                    success: false,
                    error: errorMessage
                }
            }
        })

        const batchResults = await Promise.all(batchPromises)
        results.push(...batchResults)

        // Delay between batches to avoid rate limiting
        if (i + batchSize < funds.length) {
            await new Promise(resolve => setTimeout(resolve, delayMs))
        }
    }

    return results
}

Deno.serve(async (req) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        // Initialize Supabase client with service role (for full access)
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

        const supabase = createClient(supabaseUrl, supabaseServiceKey)

        console.log('🚀 Starting NAV update job...')

        // Create a log entry for this run
        const { data: logEntry, error: logError } = await supabase
            .from('nav_update_logs')
            .insert({
                status: 'running',
                started_at: new Date().toISOString()
            })
            .select()
            .single()

        if (logError) {
            console.error('Failed to create log entry:', logError)
        }

        const logId = logEntry?.id

        // Fetch all tracked funds
        const { data: trackedFunds, error: fetchError } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name, scheme_category, scheme_type')
            .eq('is_tracked', true)
            .eq('is_active', true)

        if (fetchError) {
            throw new Error(`Failed to fetch tracked funds: ${fetchError.message}`)
        }

        if (!trackedFunds || trackedFunds.length === 0) {
            console.log('⚠️ No tracked funds found')

            // Update log entry
            if (logId) {
                await supabase
                    .from('nav_update_logs')
                    .update({
                        status: 'success',
                        completed_at: new Date().toISOString(),
                        funds_updated: 0,
                        funds_failed: 0,
                        error_details: { message: 'No tracked funds found' }
                    })
                    .eq('id', logId)
            }

            return new Response(
                JSON.stringify({
                    success: true,
                    message: 'No tracked funds found',
                    funds_updated: 0
                }),
                {
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                    status: 200
                }
            )
        }

        console.log(`📊 Found ${trackedFunds.length} tracked funds to update`)

        // Process all funds
        const results = await processFundsInBatches(trackedFunds, supabase)

        // Calculate summary
        const successCount = results.filter(r => r.success).length
        const failedCount = results.filter(r => !r.success).length
        const failedFunds = results.filter(r => !r.success)

        // Determine overall status
        let status: string
        if (failedCount === 0) {
            status = 'success'
        } else if (successCount === 0) {
            status = 'failed'
        } else {
            status = 'partial'
        }

        console.log(`\n📊 NAV Update Summary:`)
        console.log(`   ✅ Success: ${successCount}`)
        console.log(`   ❌ Failed: ${failedCount}`)
        console.log(`   📈 Status: ${status}`)

        // Update log entry with results
        if (logId) {
            await supabase
                .from('nav_update_logs')
                .update({
                    status,
                    completed_at: new Date().toISOString(),
                    funds_updated: successCount,
                    funds_failed: failedCount,
                    error_details: failedCount > 0 ? { failed_funds: failedFunds } : null
                })
                .eq('id', logId)
        }

        return new Response(
            JSON.stringify({
                success: status !== 'failed',
                status,
                message: `Updated ${successCount} funds, ${failedCount} failed`,
                funds_updated: successCount,
                funds_failed: failedCount,
                results
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200
            }
        )
    } catch (error) {
        console.error('❌ NAV update job failed:', error)

        return new Response(
            JSON.stringify({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 500
            }
        )
    }
})
