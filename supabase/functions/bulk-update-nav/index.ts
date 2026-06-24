// Supabase Edge Function: bulk-update-nav
// Optimized version that processes funds in batches
// Marks funds as inactive if they return no data (closed/merged funds)
// Stores latest NAV in both mutual_fund_nav AND mutual_funds tables

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const MFAPI_BASE_URL = 'https://api.mfapi.in/mf'

// Parse date from DD-MM-YYYY to YYYY-MM-DD
function parseNavDate(dateStr: string): string {
    const [day, month, year] = dateStr.split('-')
    return `${year}-${month}-${day}`
}

// Fetch NAV for a single fund (no retries for speed)
async function fetchFundNav(schemeCode: string): Promise<{
    nav: number;
    navDate: string;
    schemeName: string;
    schemeCategory: string;
    schemeType: string;
} | null> {
    try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000)

        const response = await fetch(`${MFAPI_BASE_URL}/${schemeCode}/latest`, {
            signal: controller.signal
        })
        clearTimeout(timeoutId)

        if (!response.ok) return null

        const data = await response.json()
        if (data.status !== 'SUCCESS' || !data.data?.[0]) return null

        const latestNav = data.data[0]
        return {
            nav: parseFloat(latestNav.nav),
            navDate: parseNavDate(latestNav.date),
            schemeName: data.meta?.scheme_name || '',
            schemeCategory: data.meta?.scheme_category || '',
            schemeType: data.meta?.scheme_type || '',
        }
    } catch {
        return null
    }
}

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
        const supabase = createClient(supabaseUrl, supabaseServiceKey)

        // Get offset from request body (for pagination)
        let offset = 0
        let limit = 1000 // Supabase range() max is 1000

        try {
            const body = await req.json()
            offset = body.offset || 0
            limit = Math.min(body.limit || 1000, 1000) // Cap at 1000
        } catch {
            // Use defaults
        }

        console.log(`🚀 Starting bulk NAV update: offset=${offset}, limit=${limit}`)

        // Fetch batch of active funds (is_tracked filter removed — RLS-blocked
        // client tracking made it unreliable; is_active alone is the source of truth)
        const { data: funds, error: fetchError } = await supabase
            .from('mutual_funds')
            .select('scheme_code, scheme_name')
            .eq('is_active', true)
            .order('scheme_code')
            .range(offset, offset + limit - 1)

        if (fetchError) throw new Error(`Failed to fetch funds: ${fetchError.message}`)
        if (!funds || funds.length === 0) {
            return new Response(
                JSON.stringify({
                    success: true,
                    message: 'No more funds to process',
                    processed: 0,
                    offset,
                    complete: true
                }),
                { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
        }

        console.log(`📊 Processing ${funds.length} funds starting at offset ${offset}`)

        // Process in parallel batches of 20
        const BATCH_SIZE = 20
        let successCount = 0
        let failCount = 0
        const navRecords: { scheme_code: string; nav: number; nav_date: string }[] = []
        const fundUpdates: { scheme_code: string; scheme_name: string; last_nav: number; last_nav_date: string; scheme_category?: string; scheme_type?: string }[] = []

        for (let i = 0; i < funds.length; i += BATCH_SIZE) {
            const batch = funds.slice(i, i + BATCH_SIZE)

            const results = await Promise.all(
                batch.map(async (fund) => {
                    const navData = await fetchFundNav(fund.scheme_code)
                    if (navData) {
                        return {
                            success: true,
                            scheme_code: fund.scheme_code,
                            scheme_name: fund.scheme_name,
                            nav: navData.nav,
                            nav_date: navData.navDate,
                            scheme_category: navData.schemeCategory,
                            scheme_type: navData.schemeType,
                        }
                    }
                    return { success: false, scheme_code: fund.scheme_code }
                })
            )

            results.forEach(r => {
                if (r.success && 'nav' in r) {
                    navRecords.push({
                        scheme_code: r.scheme_code,
                        nav: r.nav!,
                        nav_date: r.nav_date!
                    })
                    fundUpdates.push({
                        scheme_code: r.scheme_code,
                        scheme_name: r.scheme_name!,
                        last_nav: r.nav!,
                        last_nav_date: r.nav_date!,
                        scheme_category: r.scheme_category,
                        scheme_type: r.scheme_type,
                    })
                    successCount++
                } else {
                    failCount++
                }
            })
        }

        // Bulk insert NAV records
        if (navRecords.length > 0) {
            const { error: insertError } = await supabase
                .from('mutual_fund_nav')
                .upsert(navRecords, { onConflict: 'scheme_code,nav_date' })

            if (insertError) {
                console.error('NAV insert error:', insertError)
            }
        }

        // Update mutual_funds with latest NAV + category. Save the prior last_nav
        // as previous_nav so the app can show day-over-day change.
        // Batched: 1 SELECT + 1 UPSERT instead of 2 roundtrips per fund.
        if (fundUpdates.length > 0) {
            const codes = fundUpdates.map(u => u.scheme_code)
            const { data: existingRows } = await supabase
                .from('mutual_funds')
                .select('scheme_code, last_nav')
                .in('scheme_code', codes)

            const prevByCode = new Map<string, number>()
            for (const r of existingRows || []) {
                if (r.last_nav != null) prevByCode.set(r.scheme_code, parseFloat(r.last_nav))
            }

            const nowIso = new Date().toISOString()
            const upsertPayload = fundUpdates.map(u => {
                const prev = prevByCode.get(u.scheme_code)
                const row: Record<string, any> = {
                    scheme_code: u.scheme_code,
                    scheme_name: u.scheme_name,   // required: NOT NULL
                    last_nav: u.last_nav,
                    last_nav_date: u.last_nav_date,
                    updated_at: nowIso,
                }
                if (u.scheme_category) row.scheme_category = u.scheme_category
                if (u.scheme_type) row.scheme_type = u.scheme_type
                if (prev !== undefined && prev !== u.last_nav) row.previous_nav = prev
                return row
            })

            const { error: bulkErr } = await supabase
                .from('mutual_funds')
                .upsert(upsertPayload, { onConflict: 'scheme_code' })

            if (bulkErr) {
                console.error('Bulk fund update error:', bulkErr)
                // Surface in response so caller knows the write failed
                throw new Error(`DB upsert failed: ${bulkErr.message}`)
            }
        }

        // Note: previously we auto-marked failed funds as is_tracked=false.
        // Removed — transient MFAPI blips shouldn't deactivate funds. Stale funds
        // get pruned by the sync-all-funds job instead.

        const nextOffset = offset + funds.length
        const hasMore = funds.length === limit

        console.log(`✅ Processed: ${successCount} success, ${failCount} failed (untracked)`)
        console.log(`📍 Next offset: ${nextOffset}, Has more: ${hasMore}`)

        return new Response(
            JSON.stringify({
                success: true,
                processed: successCount,
                failed: failCount,
                offset,
                nextOffset,
                hasMore,
                complete: !hasMore
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    } catch (error) {
        console.error('❌ Error:', error)
        return new Response(
            JSON.stringify({ success: false, error: error.message }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
        )
    }
})
