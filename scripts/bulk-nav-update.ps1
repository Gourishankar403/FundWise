# Bulk NAV Update Script
# This script calls the bulk-update-nav function 38 times to update all 37,000+ funds

# ============================================
# CONFIGURATION
# ============================================
$SUPABASE_URL = "https://pvzgourpaesbvtjclpvk.supabase.co"
$API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2emdvdXJwYWVzYnZ0amNscHZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5NTI4ODksImV4cCI6MjA4MTUyODg4OX0.iaxIKJD0WoE1A-oFuyUCaN0GK_yNWrcMcATET4N1neQ"
# ============================================

$headers = @{
    "Authorization" = "Bearer $API_KEY"
    "apikey"        = "$API_KEY"
    "Content-Type"  = "application/json"
}

$functionUrl = "$SUPABASE_URL/functions/v1/bulk-update-nav"
$batchSize = 1000
$totalFunds = 38000
$totalBatches = [math]::Ceiling($totalFunds / $batchSize)

Write-Host "========================================"
Write-Host "  BULK NAV UPDATE - ALL MUTUAL FUNDS"
Write-Host "========================================"
Write-Host ""
Write-Host "Total batches to process: $totalBatches"
Write-Host "Batch size: $batchSize funds each"
Write-Host ""

$totalSuccess = 0
$totalFailed = 0
$startTime = Get-Date

for ($i = 0; $i -lt $totalBatches; $i++) {
    $offset = $i * $batchSize
    $batchNum = $i + 1

    Write-Host "[$batchNum/$totalBatches] Processing offset $offset..." -NoNewline

    $body = @{
        offset = $offset
        limit  = $batchSize
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri $functionUrl -Method Post -Headers $headers -Body $body -TimeoutSec 300

        $success = $response.processed
        $failed = $response.failed
        $totalSuccess += $success
        $totalFailed += $failed

        Write-Host " Done! $success updated, $failed failed"

        if ($response.complete -eq $true) {
            Write-Host ""
            Write-Host "All funds processed!"
            break
        }

        Start-Sleep -Seconds 3

    }
    catch {
        Write-Host " Error: $($_.Exception.Message)"
        Start-Sleep -Seconds 5
    }
}

$endTime = Get-Date
$duration = $endTime - $startTime
$durationStr = "{0:hh}:{0:mm}:{0:ss}" -f $duration

Write-Host ""
Write-Host "========================================"
Write-Host "  COMPLETED!"
Write-Host "========================================"
Write-Host "Total NAVs updated: $totalSuccess"
Write-Host "Total failed/closed: $totalFailed"
Write-Host "Time taken: $durationStr"
Write-Host ""
