# Course API Smoke Test Script
$baseUrl = "http://localhost:3001/api"

Write-Host "`n[SMOKE TEST] 1. Listing all courses..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/courses" -Method Get
    Write-Host "Success: Found $($response.data.Count) courses." -ForegroundColor Green
    $response.data | ForEach-Object { Write-Host " - [$($_.id)] $($_.title)" }
} catch {
    Write-Host "Error listing courses: $_" -ForegroundColor Red
}

Write-Host "`n[SMOKE TEST] 2. Creating a new course (Eligible instructor)..." -ForegroundColor Cyan
$courseData = @{
    title = "Cloud Native Architecture"
    description = "A comprehensive guide to scaling systems"
    instructorId = "1"
    metadata = @{
        technologies = @("Kubernetes", "Docker", "Terraform")
    }
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/courses" -Method Post -Body $courseData -ContentType "application/json"
    Write-Host "Success: Created course [$($response.data.id)] $($response.data.title)" -ForegroundColor Green
} catch {
    Write-Host "Error creating course: $_" -ForegroundColor Red
}

Write-Host "`n[SMOKE TEST] 3. Verifying the new course in the list..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/courses" -Method Get
    if ($response.data | Where-Object { $_.title -eq "Cloud Native Architecture" }) {
        Write-Host "Success: New course found in list!" -ForegroundColor Green
    } else {
        Write-Host "Failure: New course not found in list." -ForegroundColor Yellow
    }
} catch {
    Write-Host "Error verifying course: $_" -ForegroundColor Red
}

Write-Host "`n[SMOKE TEST] Done." -ForegroundColor Cyan
