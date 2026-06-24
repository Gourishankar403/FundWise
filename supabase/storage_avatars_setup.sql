-- ============================================
-- AVATAR STORAGE BUCKET SETUP
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor)
-- Creates the user-avatars bucket and RLS policies for profile photos
-- ============================================

-- 1. Create the bucket (id = bucket name for storage API)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'user-avatars',
  'user-avatars',
  true,                    -- Public bucket so avatar URLs work without signed URLs
  1048576,                 -- 1MB max file size
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. RLS Policies for storage.objects
-- Drop existing policies if re-running (idempotent)
DROP POLICY IF EXISTS "Public avatar read access" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own avatar" ON storage.objects;

-- Allow anyone to VIEW (SELECT) avatar images (public bucket)
CREATE POLICY "Public avatar read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'user-avatars');

-- Allow authenticated users to UPLOAD (INSERT) their own avatars
-- Files go in avatars/ folder, filename format: {user_id}-{timestamp}.{ext}
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'user-avatars'
  AND (storage.foldername(name))[1] = 'avatars'
  AND (storage.filename(name)) LIKE (auth.uid()::text || '-%')
);

-- Allow authenticated users to UPDATE their own avatars (for upsert/overwrite)
CREATE POLICY "Users can update own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'user-avatars'
  AND (storage.filename(name)) LIKE (auth.uid()::text || '-%')
)
WITH CHECK (
  bucket_id = 'user-avatars'
  AND (storage.filename(name)) LIKE (auth.uid()::text || '-%')
);

-- Allow authenticated users to DELETE their own avatars
CREATE POLICY "Users can delete own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'user-avatars'
  AND (storage.filename(name)) LIKE (auth.uid()::text || '-%')
);
