<# 
    Setup script to schedule the bulk NAV update to run automatically
    every day at 5:00 AM (system local time – set your Windows timezone
    to IST to make this 5:00 AM IST).

    Usage (run once, in an elevated PowerShell window):

        cd "C:\Users\HP\Desktop\Projects\FundWise\scripts"
        powershell.exe -ExecutionPolicy Bypass -File .\setup-bulk-nav-schedule.ps1
#>

$taskName   = "FundWise-BulkNavUpdate"
$scriptPath = Join-Path $PSScriptRoot "bulk-nav-update.ps1"

if (-not (Test-Path $scriptPath)) {
    Write-Error "bulk-nav-update.ps1 not found at path: $scriptPath"
    exit 1
}

Write-Host "Configuring scheduled task '$taskName' to run daily at 5:00 AM..."
Write-Host "Script: $scriptPath"
Write-Host ""

# Create the action to run the bulk NAV update script
$action = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$scriptPath`""

# Daily trigger at 5:00 AM local time
$trigger = New-ScheduledTaskTrigger -Daily -At 5:00

# Run as SYSTEM with highest privileges so it works even if you're logged out
$principal = New-ScheduledTaskPrincipal `
    -UserId "SYSTEM" `
    -LogonType ServiceAccount `
    -RunLevel Highest

$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -RunOnlyIfNetworkAvailable

$task = New-ScheduledTask -Action $action -Trigger $trigger -Principal $principal -Settings $settings

$existing = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue

if ($existing) {
    Register-ScheduledTask -TaskName $taskName -InputObject $task -Force | Out-Null
    Write-Host "Updated existing scheduled task '$taskName'."
} else {
    Register-ScheduledTask -TaskName $taskName -InputObject $task | Out-Null
    Write-Host "Created new scheduled task '$taskName'."
}

Write-Host ""
Write-Host "Done. The bulk NAV update will now run every day at 5:00 AM (system local time)."
Write-Host "Make sure your Windows timezone is set to IST for this to be 5:00 AM IST."

