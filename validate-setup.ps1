# Script de validación del entorno para compilar proyectos Pokemon
# Válido para: pokemon-mobile (Expo/React Native) y pokemon-app (React/Vite)

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "VALIDACION DEL ENTORNO - POKEMON PROJECTS" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# 1. Verificar Node.js
Write-Host "1. Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "   OK Node.js: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "   ERROR Node.js NO esta instalado" -ForegroundColor Red
}

# 2. Verificar npm
Write-Host "`n2. Verificando npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "   OK npm: v$npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "   ERROR npm NO esta instalado" -ForegroundColor Red
}

# 3. Verificar Java Development Kit (JDK)
Write-Host "`n3. Verificando Java Development Kit..." -ForegroundColor Yellow
try {
    $javaVersion = java -version 2>&1
    if ($javaVersion -match "version") {
        Write-Host "   OK Java esta instalado" -ForegroundColor Green
    }
}
catch {
    Write-Host "   ERROR Java NO esta instalado" -ForegroundColor Red
}

# 4. Verificar JAVA_HOME
Write-Host "`n4. Verificando variable JAVA_HOME..." -ForegroundColor Yellow
$javaHome = [Environment]::GetEnvironmentVariable("JAVA_HOME", "User")
if ($javaHome) {
    Write-Host "   OK JAVA_HOME esta configurado: $javaHome" -ForegroundColor Green
    if (Test-Path $javaHome) {
        Write-Host "   OK Ruta existe" -ForegroundColor Green
    }
    else {
        Write-Host "   ERROR Ruta no existe" -ForegroundColor Red
    }
}
else {
    Write-Host "   ERROR JAVA_HOME NO esta configurado" -ForegroundColor Red
}

# 5. Verificar Android SDK
Write-Host "`n5. Verificando Android SDK..." -ForegroundColor Yellow
$androidSdkPath = "C:\Users\Rodri\AppData\Local\Android\Sdk"
if (Test-Path $androidSdkPath) {
    Write-Host "   OK Android SDK encontrado en: $androidSdkPath" -ForegroundColor Green
    
    # Verificar subcomponentes
    $platformsPath = "$androidSdkPath\platforms"
    $buildToolsPath = "$androidSdkPath\build-tools"
    
    if (Test-Path $platformsPath) {
        $platforms = Get-ChildItem $platformsPath -ErrorAction SilentlyContinue
        Write-Host "   OK Plataformas Android encontradas: $($platforms.Count)" -ForegroundColor Green
    }
    else {
        Write-Host "   ERROR Carpeta de plataformas no encontrada" -ForegroundColor Red
    }
    
    if (Test-Path $buildToolsPath) {
        $buildTools = Get-ChildItem $buildToolsPath -ErrorAction SilentlyContinue
        Write-Host "   OK Build-tools encontrados: $($buildTools.Count) version(es)" -ForegroundColor Green
    }
    else {
        Write-Host "   ERROR Carpeta de build-tools no encontrada" -ForegroundColor Red
    }
}
else {
    Write-Host "   ERROR Android SDK NO encontrado en $androidSdkPath" -ForegroundColor Red
}

# 6. Verificar ANDROID_HOME
Write-Host "`n6. Verificando variable ANDROID_HOME..." -ForegroundColor Yellow
$androidHome = [Environment]::GetEnvironmentVariable("ANDROID_HOME", "User")
if ($androidHome) {
    Write-Host "   OK ANDROID_HOME esta configurado: $androidHome" -ForegroundColor Green
}
else {
    Write-Host "   ERROR ANDROID_HOME NO esta configurado" -ForegroundColor Red
    Write-Host "   Recomendacion: Configurar ANDROID_HOME = $androidSdkPath" -ForegroundColor Yellow
}

# 7. Verificar dependencias del proyecto pokemon-mobile
Write-Host "`n7. Verificando dependencias de pokemon-mobile..." -ForegroundColor Yellow
$mobileNodeModules = "c:\Users\Rodri\OneDrive\Desktop\Prueba\pokemon-mobile\node_modules"
if (Test-Path $mobileNodeModules) {
    Write-Host "   OK node_modules instalados en pokemon-mobile" -ForegroundColor Green
}
else {
    Write-Host "   ERROR node_modules NO instalados en pokemon-mobile" -ForegroundColor Red
    Write-Host "   Ejecutar: cd pokemon-mobile; npm install" -ForegroundColor Yellow
}

# 8. Verificar dependencias del proyecto pokemon-app
Write-Host "`n8. Verificando dependencias de pokemon-app..." -ForegroundColor Yellow
$appNodeModules = "c:\Users\Rodri\OneDrive\Desktop\Prueba\pokemon-app\node_modules"
if (Test-Path $appNodeModules) {
    Write-Host "   OK node_modules instalados en pokemon-app" -ForegroundColor Green
}
else {
    Write-Host "   ERROR node_modules NO instalados en pokemon-app" -ForegroundColor Red
    Write-Host "   Ejecutar: cd pokemon-app; npm install" -ForegroundColor Yellow
}

# 9. Verificar Expo CLI (si es necesario)
Write-Host "`n9. Verificando Expo CLI..." -ForegroundColor Yellow
try {
    $expoVersion = npx expo --version 2>&1
    if ($expoVersion -match "expo") {
        Write-Host "   OK Expo CLI esta disponible" -ForegroundColor Green
    }
}
catch {
    Write-Host "   ERROR Expo CLI no esta disponible" -ForegroundColor Red
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "RESUMEN Y RECOMENDACIONES" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Para compilar pokemon-mobile (Expo/React Native para Android):" -ForegroundColor Yellow
Write-Host "1. Node.js debe estar instalado" -ForegroundColor White
Write-Host "2. npm debe estar instalado" -ForegroundColor White
Write-Host "3. Java Development Kit (JDK 17+)" -ForegroundColor White
Write-Host "4. JAVA_HOME debe estar configurado" -ForegroundColor White
Write-Host "5. Android SDK" -ForegroundColor White
Write-Host "6. ANDROID_HOME debe estar configurado" -ForegroundColor White
Write-Host "7. Dependencias npm instaladas" -ForegroundColor White

Write-Host "`nPara compilar pokemon-app (React + Vite):" -ForegroundColor Yellow
Write-Host "1. Node.js debe estar instalado" -ForegroundColor White
Write-Host "2. npm debe estar instalado" -ForegroundColor White
Write-Host "3. Dependencias npm instaladas" -ForegroundColor White

Write-Host "`n========================================`n" -ForegroundColor Cyan
