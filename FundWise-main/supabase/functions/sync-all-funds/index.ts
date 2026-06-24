// Supabase Edge Function: sync-all-funds
// This function fetches ALL mutual fund schemes from MFAPI.in
// and stores them in the mutual_funds table.
// Run this once to populate your database with all available funds.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const MFAPI_BASE_URL = 'https://api.mfapi.in/mf'

interface MFScheme {
    schemeCode: number
    schemeName: string
    isinGrowth?: string
    isinDivReinvestment?: string
}

interface FundInsert {
    scheme_code: string
    scheme_name: string
    is_active: boolean
    is_tracked: boolean
}

Deno.serve(async (req) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

        const supabase = createClient(supabaseUrl, supabaseServiceKey)

        console.log('🚀 Starting full fund sync from MFAPI.in...')

        // Fetch all schemes from MFAPI.in
        console.log('📥 Fetching all schemes from API...')
        const response = await fetch(MFAPI_BASE_URL)

        if (!response.ok) {
            throw new Error(`Failed to fetch schemes: ${response.status} ${response.statusText}`)
        }

        const schemes: MFScheme[] = await response.json()
        console.log(`📊 Retrieved ${schemes.length} schemes from API`)

        // Prepare data for insertion
        const fundsToInsert: FundInsert[] = schemes.map(scheme => ({
            scheme_code: scheme.schemeCode.toString(),
            scheme_name: scheme.schemeName,
            is_active: true,
            is_tracked: false, // Only track when user invests
        }))

        // Insert in batches of 1000 to avoid timeout
        const BATCH_SIZE = 1000
        let inserted = 0
        let updated = 0
        let errors = 0

        console.log(`📤 Inserting ${fundsToInsert.length} funds in batches of ${BATCH_SIZE}...`)

        for (let i = 0; i < fundsToInsert.length; i += BATCH_SIZE) {
            const batch = fundsToInsert.slice(i, i + BATCH_SIZE)

            const { data, error } = await supabase
                .from('mutual_funds')
                .upsert(batch, {
                    onConflict: 'scheme_code',
                    ignoreDuplicates: false,
                })
                .select('scheme_code')

            if (error) {
                console.error(`Batch ${Math.floor(i / BATCH_SIZE) + 1} error:`, error)
                errors += batch.length
            } else {
                inserted += batch.length
                console.log(`✅ Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(fundsToInsert.length / BATCH_SIZE)} - ${batch.length} funds processed`)
            }
        }

        console.log(`\n📊 Sync Summary:`)
        console.log(`   ✅ Processed: ${inserted}`)
        console.log(`   ❌ Errors: ${errors}`)

        return new Response(
            JSON.stringify({
                success: true,
                message: `Synced ${inserted} mutual funds from MFAPI.in`,
                total_schemes: schemes.length,
                processed: inserted,
                errors: errors,
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            }
        )
    } catch (error) {
        console.error('❌ Fund sync failed:', error)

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
