#!/bin/bash
# Script de verificación pre-deploy para QA

echo "🔍 Verificando estructura del módulo de obligaciones..."

# Verificar que existen los archivos principales
if [ ! -f "src/modules/bookkeeping/modules/obligaciones/services/obligaciones.service.ts" ]; then
    echo "❌ Error: No se encuentra el archivo obligaciones.service.ts"
    exit 1
fi

if [ ! -f "src/modules/bookkeeping/modules/obligaciones/ui/ObligacionesContainerSimple.tsx" ]; then
    echo "❌ Error: No se encuentra el archivo ObligacionesContainerSimple.tsx"
    exit 1
fi

if [ ! -f "src/modules/bookkeeping/modules/obligaciones/interface/obligaciones.interface.ts" ]; then
    echo "❌ Error: No se encuentra el archivo obligaciones.interface.ts"
    exit 1
fi

echo "✅ Todos los archivos principales existen"

# Verificar que no existen archivos backup
if find . -name "*_backup*" -o -name "*backup*" | grep -q .; then
    echo "❌ Error: Se encontraron archivos backup que pueden causar problemas en el build:"
    find . -name "*_backup*" -o -name "*backup*"
    exit 1
fi

echo "✅ No se encontraron archivos backup problemáticos"

# Verificar dependencias críticas
if ! npm list exceljs > /dev/null 2>&1; then
    echo "❌ Error: Falta la dependencia exceljs"
    exit 1
fi

if ! npm list file-saver > /dev/null 2>&1; then
    echo "❌ Error: Falta la dependencia file-saver"
    exit 1
fi

echo "✅ Todas las dependencias críticas están instaladas"

# Ejecutar el build
echo "🔨 Ejecutando build de verificación..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build exitoso! El proyecto está listo para deploy en QA"
else
    echo "❌ Build falló. Revisar errores antes del deploy"
    exit 1
fi