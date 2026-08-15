# ============================================================
# ResumeAI — Start All Services
# Run this from the project root: .\start.ps1
# ============================================================

Write-Host ""
Write-Host "  ResumeAI — Starting all services..." -ForegroundColor Cyan
Write-Host ""

# Kill any leftover PHP or Node dev-server processes from previous sessions
Write-Host "  Cleaning up stale processes..." -ForegroundColor Yellow
Stop-Process -Name php  -Force -ErrorAction SilentlyContinue
Stop-Process -Name node -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

# 1. Laravel Backend  (php artisan serve on port 8000)
Write-Host "  [1/3] Starting Laravel backend  -> http://127.0.0.1:8000" -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", `
    "cd C:\Users\ASUS\Projects_2026\AI_Resume_Analyzer\backend; php artisan serve"

Start-Sleep -Seconds 1

# 2. FastAPI AI Service (uvicorn on port 8001)
Write-Host "  [2/3] Starting FastAPI AI service -> http://127.0.0.1:8001" -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", `
    "cd C:\Users\ASUS\Projects_2026\AI_Resume_Analyzer\ai-service; .\.venv\Scripts\Activate.ps1; uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload"

Start-Sleep -Seconds 1

# 3. React Frontend (Vite dev server on port 5200)
Write-Host "  [3/3] Starting React frontend    -> http://localhost:5200" -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", `
    "cd C:\Users\ASUS\Projects_2026\AI_Resume_Analyzer\frontend; npm run dev"

Write-Host ""
Write-Host "  All services launched!" -ForegroundColor Cyan
Write-Host "  Open http://localhost:5200 in your browser." -ForegroundColor White
Write-Host ""
