/**
 * Creates the user-avatars storage bucket in Supabase via the API.
 * Run: node scripts/create-avatars-bucket.js
 *
 * Requires: EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env
 * Or use the Supabase SQL script instead: supabase/storage_avatars_setup.sql
 */

try { require('dotenv').config(); } catch { /* dotenv optional */ }
const { createClient } = require('@supabase/supabase-js');

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error('Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY in .env');
  process.exit(1);
}

const supabase = createClient(url, key);

async function main() {
  const { data, error } = await supabase.storage.createBucket('user-avatars', {
    public: true,
    fileSizeLimit: '1MB',
    allowedMimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  });

  if (error) {
    if (error.message?.includes('already exists')) {
      console.log('Bucket user-avatars already exists.');
      return;
    }
    console.error('Error creating bucket:', error.message);
    console.log('\nRun supabase/storage_avatars_setup.sql in Supabase SQL Editor instead.');
    process.exit(1);
  }

  console.log('Bucket user-avatars created successfully!');
  console.log('Remember to add RLS policies via supabase/storage_avatars_setup.sql');
}

main();
