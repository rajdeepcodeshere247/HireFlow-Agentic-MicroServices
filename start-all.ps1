# HireFlow 1-Click Local Runner
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "🚀 Starting HireFlow OS Local Environment 🚀" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# 1. Setup Database
Write-Host "[1/3] Generating Prisma SQLite Database..." -ForegroundColor Yellow
cd backend
npx prisma db push --schema ../database/postgres/schema.prisma
cd ..

# 2. Start Core Node.js Services
Write-Host "[2/3] Starting Frontend, Backend, and API Gateway..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit -Command `"Title Frontend; cd apps/frontend; npm run dev`"" -WindowStyle Normal
Start-Process powershell -ArgumentList "-NoExit -Command `"Title Backend; cd backend; npm run dev`"" -WindowStyle Normal
Start-Process powershell -ArgumentList "-NoExit -Command `"Title Gateway; cd services/gateway; npm run dev`"" -WindowStyle Normal

# 3. Start Core AI/ML Python Services (Optional)
Write-Host "[3/3] Starting Python AI Microservices..." -ForegroundColor Yellow
$pythonServices = @(
    @{ Name="ats-scoring"; Port=8001 },
    @{ Name="mock-interview"; Port=8002 },
    @{ Name="rag-engine"; Port=8003 }
)

foreach ($srv in $pythonServices) {
    $folder = "ai-ml/" + $srv.Name
    $port = $srv.Port
    if (Test-Path $folder) {
        Write-Host "  -> Booting $($srv.Name) on port $port..." -ForegroundColor Gray
        Start-Process powershell -ArgumentList "-NoExit -Command `"Title $($srv.Name); cd $folder; if (!(Test-Path venv)) { python -m venv venv }; .\venv\Scripts\activate; pip install -r requirements.txt; uvicorn main:app --port $port`"" -WindowStyle Minimized
    }
}

Write-Host "=============================================" -ForegroundColor Green
Write-Host "✅ All services successfully launched!" -ForegroundColor Green
Write-Host "-> Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "-> Gateway:  http://localhost:8080" -ForegroundColor White
Write-Host "=============================================" -ForegroundColor Green
Write-Host "Press any key to exit this launcher..."
$Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
