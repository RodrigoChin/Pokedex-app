# Script para configurar todas las variables de entorno correctamente

Write-Host "Configurando variables de entorno..." -ForegroundColor Cyan

# 1. Verificar y agregar JAVA_HOME al PATH si no está
$javaPath = "C:\Program Files\Java\jdk-17\bin"
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")

if ($currentPath -notlike "*jdk-17*") {
    $newPath = "$currentPath;$javaPath"
    [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
    Write-Host "Agregado Java al PATH" -ForegroundColor Green
} else {
    Write-Host "Java ya está en el PATH" -ForegroundColor Green
}

# 2. Agregar Android platform-tools al PATH si no está
$androidPath = "C:\Users\Rodri\AppData\Local\Android\Sdk\platform-tools"
if ($currentPath -notlike "*platform-tools*") {
    $currentPath = [Environment]::GetEnvironmentVariable("Path", "User")
    $newPath = "$currentPath;$androidPath"
    [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
    Write-Host "Agregado Android platform-tools al PATH" -ForegroundColor Green
} else {
    Write-Host "Android platform-tools ya está en el PATH" -ForegroundColor Green
}

Write-Host "`nVariables de entorno configuradas correctamente" -ForegroundColor Green
Write-Host "Cierra y vuelve a abrir PowerShell para que se apliquen los cambios." -ForegroundColor Yellow
