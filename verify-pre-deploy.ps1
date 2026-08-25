# Script de verificación pre-deploy para QA (PowerShell)

Write-Host "🔍 Verificando estructura del módulo de obligaciones..." -ForegroundColor Cyan

# Verificar que existen los archivos principales
$files = @(
    "src/modules/bookkeeping/modules/obligaciones/services/obligaciones.service.ts",
    "src/modules/bookkeeping/modules/obligaciones/ui/ObligacionesContainerSimple.tsx",
    "src/modules/bookkeeping/modules/obligaciones/interface/obligaciones.interface.ts"
)

foreach ($file in $files) {
    if (!(Test-Path $file)) {
        Write-Host "❌ Error: No se encuentra el archivo $file" -ForegroundColor Red
        exit 1
    }
}

Write-Host "✅ Todos los archivos principales existen" -ForegroundColor Green

# Verificar que no existen archivos backup
$backupFiles = Get-ChildItem -Recurse -Name "*_backup*", "*backup*" -ErrorAction SilentlyContinue
if ($backupFiles) {
    Write-Host "❌ Error: Se encontraron archivos backup que pueden causar problemas en el build:" -ForegroundColor Red
    $backupFiles | ForEach-Object { Write-Host "  - $_" -ForegroundColor Yellow }
    exit 1
}

Write-Host "✅ No se encontraron archivos backup problemáticos" -ForegroundColor Green

# Verificar dependencias críticas
try {
    npm list exceljs 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error: Falta la dependencia exceljs" -ForegroundColor Red
        exit 1
    }
    
    npm list file-saver 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error: Falta la dependencia file-saver" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Error verificando dependencias: $_" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Todas las dependencias críticas están instaladas" -ForegroundColor Green

# Ejecutar el build
Write-Host "🔨 Ejecutando build de verificación..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build exitoso! El proyecto está listo para deploy en QA" -ForegroundColor Green
} else {
    Write-Host "❌ Build falló. Revisar errores antes del deploy" -ForegroundColor Red
    exit 1
}