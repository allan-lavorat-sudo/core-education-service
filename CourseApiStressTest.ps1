# API Stress Test - Courses API
$baseUrl = "http://localhost:3001/api/courses"
$totalRequests = 50
$results = @()
$failureCount = 0

Write-Host "[STRESS TEST] Disparando $totalRequests requisições para $baseUrl..." -ForegroundColor Cyan

$elapsed = Measure-Command {
    for ($i = 1; $i -le $totalRequests; $i++) {
        $payload = @{
            title        = "Stress Test Course $i"
            description  = "Carga massiva de automação"
            instructorId = "1"
            metadata     = @{ technologies = @("CI/CD", "Automation") }
        } | ConvertTo-Json

        try {
            $requestTime = Measure-Command {
                $res = Invoke-RestMethod -Uri $baseUrl -Method Post -ContentType "application/json" -Body $payload
            }
            
            $results += [PSCustomObject]@{
                ID         = $i
                Time_ms    = $requestTime.TotalMilliseconds
                StatusCode = 201
            }
        }
        catch {
            $failureCount++
            Write-Host "X" -NoNewline -ForegroundColor Red
        }
    }
}

# Métricas Finais
$avgTime = ($results | Measure-Object -Property Time_ms -Average).Average
$maxTime = ($results | Measure-Object -Property Time_ms -Maximum).Maximum

Write-Host "`n--- RELATÓRIO DE PERFORMANCE ---" -ForegroundColor Yellow
Write-Host "Total de Requisições: $totalRequests"
Write-Host "Falhas: $failureCount"
Write-Host "Tempo Total Gasto: $($elapsed.TotalSeconds)s"
Write-Host "Latência Média: $([Math]::Round($avgTime, 2)) ms"
Write-Host "Latência Máxima (Pico): $([Math]::Round($maxTime, 2)) ms"

if ($failureCount -gt 0) {
    Write-Host "[STATUS] Falha: Requisições falharam durante o teste." -ForegroundColor Red
    exit 1
}

if ($avgTime -lt 100) {
    Write-Host "[STATUS] Performance Excelente (Otimizada)" -ForegroundColor Green
    exit 0
}
else {
    Write-Host "[STATUS] Alerta: Latência detectada acima do SLA de 100ms" -ForegroundColor Red
    exit 1
}
