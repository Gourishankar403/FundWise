# ============================================
# FundLingo Assessment System Setup Script
# ============================================

Write-Host "🎯 FundLingo Assessment System Setup" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Supabase CLI is installed
Write-Host "Checking Supabase CLI..." -ForegroundColor Yellow
$supabaseCli = Get-Command supabase -ErrorAction SilentlyContinue

if (-not $supabaseCli) {
    Write-Host "❌ Supabase CLI not found!" -ForegroundColor Red
    Write-Host "Please install it first: npm install -g supabase" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Supabase CLI found" -ForegroundColor Green
Write-Host ""

# Get project details
Write-Host "Enter your Supabase project details:" -ForegroundColor Cyan
$projectRef = Read-Host "Project Reference ID"
$dbPassword = Read-Host "Database Password" -AsSecureString
$dbPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($dbPassword))

Write-Host ""
Write-Host "🔗 Linking to Supabase project..." -ForegroundColor Yellow

# Link project
supabase link --project-ref $projectRef

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to link project" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Project linked successfully" -ForegroundColor Green
Write-Host ""

# Run database migrations
Write-Host "📊 Running database migrations..." -ForegroundColor Yellow
Write-Host ""

Write-Host "1. Creating assessment schema..." -ForegroundColor Cyan
$schemaContent = Get-Content -Path "supabase/assessment_schema.sql" -Raw
$schemaResult = $schemaContent | supabase db execute

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Schema created successfully" -ForegroundColor Green
} else {
    Write-Host "⚠️  Schema creation had issues (may already exist)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "2. Seeding assessment questions..." -ForegroundColor Cyan
$seedContent = Get-Content -Path "supabase/assessment_seed.sql" -Raw
$seedResult = $seedContent | supabase db execute

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Questions seeded successfully" -ForegroundColor Green
} else {
    Write-Host "⚠️  Seeding had issues (questions may already exist)" -ForegroundColor Yellow
}

Write-Host ""

# Deploy Edge Function
Write-Host "🚀 Deploying Edge Function..." -ForegroundColor Yellow
supabase functions deploy assess-user-level

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Edge function deployed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to deploy edge function" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Verify setup
Write-Host "🔍 Verifying setup..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Checking assessment questions..." -ForegroundColor Cyan
$checkQuery = "SELECT COUNT(*) as count FROM assessment_questions WHERE is_active = true;"
$questionCount = $checkQuery | supabase db execute

Write-Host "Questions in database: $questionCount" -ForegroundColor White

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Update world IDs in assessment_seed.sql to match your actual world IDs" -ForegroundColor White
Write-Host "2. Test the assessment flow in your app" -ForegroundColor White
Write-Host "3. Check the ASSESSMENT_SYSTEM.md for detailed documentation" -ForegroundColor White
Write-Host ""
Write-Host "To test the edge function locally:" -ForegroundColor Yellow
Write-Host "  supabase functions serve assess-user-level" -ForegroundColor White
Write-Host ""
Write-Host "To view function logs:" -ForegroundColor Yellow
Write-Host "  supabase functions logs assess-user-level" -ForegroundColor White
Write-Host ""
