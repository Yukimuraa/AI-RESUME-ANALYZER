# ResumeAI Stage 1 - Setup Script (Fixed)
# Run in PowerShell as Administrator
# Usage: .\setup.ps1

$ProjectRoot = "C:\Users\ASUS\Projects_2026\AI_Resume_Analyzer"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ResumeAI Stage 1 Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# -------------------------------------------
# STEP 1: Check prerequisites
# -------------------------------------------
Write-Host "[1/7] Checking prerequisites..." -ForegroundColor Yellow
$phpVer      = php --version 2>&1 | Select-Object -First 1
$composerVer = composer --version 2>&1 | Select-Object -First 1
$nodeVer     = node --version 2>&1
$npmVer      = npm --version 2>&1
$pythonVer   = python --version 2>&1
Write-Host "  PHP:      $phpVer" -ForegroundColor Gray
Write-Host "  Composer: $composerVer" -ForegroundColor Gray
Write-Host "  Node:     $nodeVer" -ForegroundColor Gray
Write-Host "  npm:      $npmVer" -ForegroundColor Gray
Write-Host "  Python:   $pythonVer" -ForegroundColor Gray
Write-Host ""

# -------------------------------------------
# STEP 2: Frontend - npm install
# -------------------------------------------
Write-Host "[2/7] Installing frontend npm dependencies..." -ForegroundColor Yellow
Set-Location "$ProjectRoot\frontend"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: npm install failed!" -ForegroundColor Red
    exit 1
}
Write-Host "  Frontend dependencies installed." -ForegroundColor Green
Write-Host ""

# -------------------------------------------
# STEP 3: Backend - Create Laravel project
# Read custom files into memory, wipe backend/,
# let Composer scaffold clean, then restore.
# -------------------------------------------
Write-Host "[3/7] Creating Laravel backend project..." -ForegroundColor Yellow
Set-Location $ProjectRoot

$vendorExists = Test-Path "$ProjectRoot\backend\vendor"

if ($vendorExists) {
    Write-Host "  vendor/ already exists - skipping composer create-project." -ForegroundColor Gray
    Write-Host "  Delete backend\vendor to force a fresh scaffold." -ForegroundColor Gray
} else {
    $customApiPhp    = Get-Content "$ProjectRoot\backend\routes\api.php" -Raw -ErrorAction SilentlyContinue
    $customEnvEx     = Get-Content "$ProjectRoot\backend\.env.example"   -Raw -ErrorAction SilentlyContinue
    $customGitIgnore = Get-Content "$ProjectRoot\backend\.gitignore"      -Raw -ErrorAction SilentlyContinue

    Write-Host "  Removing backend/ so Composer gets a clean empty directory..." -ForegroundColor Gray
    Remove-Item "$ProjectRoot\backend" -Recurse -Force -ErrorAction SilentlyContinue

    Write-Host "  Running composer create-project laravel/laravel backend --prefer-dist" -ForegroundColor Gray
    composer create-project laravel/laravel "$ProjectRoot\backend" --prefer-dist
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: composer create-project failed!" -ForegroundColor Red
        exit 1
    }

    Write-Host "  Restoring custom files..." -ForegroundColor Gray
    if ($customApiPhp) {
        Set-Content "$ProjectRoot\backend\routes\api.php" $customApiPhp -Encoding UTF8
        Write-Host "  [OK] routes\api.php restored" -ForegroundColor Green
    }
    if ($customGitIgnore) {
        Set-Content "$ProjectRoot\backend\.gitignore" $customGitIgnore -Encoding UTF8
        Write-Host "  [OK] .gitignore restored" -ForegroundColor Green
    }
    if ($customEnvEx) {
        Set-Content "$ProjectRoot\backend\.env.example" $customEnvEx -Encoding UTF8
        Write-Host "  [OK] .env.example restored" -ForegroundColor Green
    }
}

Write-Host "  Laravel project ready." -ForegroundColor Green
Write-Host ""

# -------------------------------------------
# STEP 4: Backend - Configure .env
# -------------------------------------------
Write-Host "[4/7] Configuring Laravel .env..." -ForegroundColor Yellow
Set-Location "$ProjectRoot\backend"

$envContent = Get-Content ".env" -Raw -ErrorAction SilentlyContinue
if (-not ($envContent -match "APP_KEY=base64:")) {
    Write-Host "  Generating APP_KEY..." -ForegroundColor Gray
    php artisan key:generate
}

$envText = Get-Content ".env" -Raw
$envText = $envText -replace "(?m)^APP_NAME=.*",     "APP_NAME=ResumeAI"
$envText = $envText -replace "(?m)^DB_CONNECTION=.*","DB_CONNECTION=mysql"
$envText = $envText -replace "(?m)^DB_HOST=.*",      "DB_HOST=127.0.0.1"
$envText = $envText -replace "(?m)^DB_PORT=.*",      "DB_PORT=3306"
$envText = $envText -replace "(?m)^DB_DATABASE=.*",  "DB_DATABASE=resumeai"
$envText = $envText -replace "(?m)^DB_USERNAME=.*",  "DB_USERNAME=root"
$envText = $envText -replace "(?m)^DB_PASSWORD=.*",  "DB_PASSWORD="
if ($envText -notmatch "AI_SERVICE_URL") {
    $envText += "`nAI_SERVICE_URL=http://127.0.0.1:8001`n"
}
Set-Content ".env" $envText -Encoding UTF8
Write-Host "  .env configured (MySQL + AI_SERVICE_URL)." -ForegroundColor Green
Write-Host ""

# -------------------------------------------
# STEP 5: Backend - CORS for React :5173
# -------------------------------------------
Write-Host "[5/7] Patching CORS for React dev server (:5173)..." -ForegroundColor Yellow
$corsPath = "$ProjectRoot\backend\config\cors.php"
if (Test-Path $corsPath) {
    $corsText = Get-Content $corsPath -Raw
    $corsText = $corsText -replace "('allowed_origins'\s*=>\s*\[)[^\]]*\]", "`$1'http://localhost:5173', 'http://127.0.0.1:5173', '*']"
    Set-Content $corsPath $corsText -Encoding UTF8
    Write-Host "  CORS updated." -ForegroundColor Green
} else {
    Write-Host "  config\cors.php not found - will patch manually if needed." -ForegroundColor Yellow
}
Write-Host ""

# -------------------------------------------
# STEP 6: Python - Create venv + install deps
# -------------------------------------------
Write-Host "[6/7] Setting up Python virtual environment..." -ForegroundColor Yellow
Set-Location "$ProjectRoot\ai-service"

$venvExists = Test-Path ".venv"
if (-not $venvExists) {
    Write-Host "  Creating .venv..." -ForegroundColor Gray
    python -m venv .venv
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ERROR: python -m venv failed! Is Python 3.8+ installed?" -ForegroundColor Red
        exit 1
    }
}

Write-Host "  Upgrading pip..." -ForegroundColor Gray
& ".\.venv\Scripts\python.exe" -m pip install --upgrade pip --quiet

Write-Host "  Installing requirements.txt..." -ForegroundColor Gray
& ".\.venv\Scripts\pip.exe" install -r requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ERROR: pip install failed!" -ForegroundColor Red
    exit 1
}
Write-Host "  Python venv ready." -ForegroundColor Green
Write-Host ""

# -------------------------------------------
# STEP 7: MySQL - Create database
# -------------------------------------------
Write-Host "[7/7] Creating MySQL database 'resumeai'..." -ForegroundColor Yellow
$sqlCmd = "CREATE DATABASE IF NOT EXISTS resumeai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
$mysqlResult = ($sqlCmd | mysql -u root 2>&1)
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Database 'resumeai' created/verified (no password)." -ForegroundColor Green
} else {
    Write-Host "  Could not auto-create (root may have a password)." -ForegroundColor Yellow
    Write-Host "  Run manually in a terminal:" -ForegroundColor Yellow
    Write-Host "    mysql -u root -p" -ForegroundColor Cyan
    Write-Host "    CREATE DATABASE IF NOT EXISTS resumeai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" -ForegroundColor Cyan
    Write-Host "    EXIT;" -ForegroundColor Cyan
    Write-Host "  Then set DB_PASSWORD in backend\.env" -ForegroundColor Cyan
}
Write-Host ""

# -------------------------------------------
# Done!
# -------------------------------------------
Write-Host "========================================"  -ForegroundColor Cyan
Write-Host "  SETUP COMPLETE!"                         -ForegroundColor Green
Write-Host "========================================"  -ForegroundColor Cyan
Write-Host ""
Write-Host "Start the 3 services in SEPARATE terminals:" -ForegroundColor White
Write-Host ""
Write-Host "  [Terminal 1] React Frontend:" -ForegroundColor Yellow
Write-Host "    cd $ProjectRoot\frontend" -ForegroundColor Cyan
Write-Host "    npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "  [Terminal 2] Laravel Backend:" -ForegroundColor Yellow
Write-Host "    cd $ProjectRoot\backend" -ForegroundColor Cyan
Write-Host "    php artisan serve" -ForegroundColor Cyan
Write-Host ""
Write-Host "  [Terminal 3] FastAPI AI Service:" -ForegroundColor Yellow
Write-Host "    cd $ProjectRoot\ai-service" -ForegroundColor Cyan
Write-Host "    .\.venv\Scripts\Activate.ps1" -ForegroundColor Cyan
Write-Host "    uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload" -ForegroundColor Cyan
Write-Host ""
Write-Host "  [MySQL Connection Test]:" -ForegroundColor Yellow
Write-Host "    cd $ProjectRoot\backend" -ForegroundColor Cyan
Write-Host "    php artisan migrate:status" -ForegroundColor Cyan
Write-Host ""
