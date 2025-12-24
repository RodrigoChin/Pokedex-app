# VALIDACION DEL ENTORNO - POKEMON PROJECTS

## ESTADO ACTUAL

### ✓ Lo que TIENES:
- **Android SDK**: Instalado en `C:\Users\Rodri\AppData\Local\Android\Sdk`
- **Plataformas Android**: 1 plataforma disponible
- **Build-tools**: 1 versión disponible

### ✗ Lo que FALTA:
1. **Node.js** - NO INSTALADO
2. **npm** - NO INSTALADO (viene con Node.js)
3. **Java Development Kit (JDK)** - NO INSTALADO
4. **JAVA_HOME** - NO CONFIGURADO
5. **ANDROID_HOME** - NO CONFIGURADO
6. **Dependencias npm** - NO INSTALADAS en ambos proyectos

---

## PLAN DE INSTALACION

### Paso 1: Instalar Node.js y npm
**Acciones:**
1. Descargar Node.js LTS desde: https://nodejs.org/
2. Ejecutar el instalador y seguir los pasos (instalará npm automáticamente)
3. Reiniciar la terminal/PC para que los cambios se apliquen
4. Verificar con: `node --version` y `npm --version`

---

### Paso 2: Instalar Java Development Kit (JDK)
**Opciones:**
- **Opción A (Recomendado):** Instalar via Windows Package Manager
  ```powershell
  winget install Oracle.JDK.17
  ```
  
- **Opción B:** Descargar manualmente desde: https://www.oracle.com/java/technologies/downloads/#jdk17-windows
  (Requiere cuenta Oracle gratis)

**Después de instalar:**
1. Verificar con: `java -version`

---

### Paso 3: Configurar variables de entorno

#### JAVA_HOME:
1. Abre "Variables de entorno" (busca en Windows)
2. Haz clic en "Variables de entorno"
3. Nuevo → Variable de usuario:
   - **Nombre:** JAVA_HOME
   - **Valor:** `C:\Program Files\Java\jdk-17` (ajusta según tu instalación)
4. Haz clic en "Aceptar"

#### ANDROID_HOME:
1. Nuevo → Variable de usuario:
   - **Nombre:** ANDROID_HOME
   - **Valor:** `C:\Users\Rodri\AppData\Local\Android\Sdk`
2. Haz clic en "Aceptar"

#### PATH (si es necesario):
- Asegúrate de que estas rutas estén en la variable PATH:
  - `C:\Program Files\nodejs` (o donde hayas instalado Node.js)
  - `C:\Program Files\Java\jdk-17\bin` (ajusta según tu JDK)
  - `C:\Users\Rodri\AppData\Local\Android\Sdk\platform-tools`

**Después de cambiar variables de entorno:**
- Reinicia VS Code o la terminal para que se apliquen los cambios

---

### Paso 4: Instalar dependencias npm

#### Para pokemon-mobile (Expo/React Native):
```powershell
cd "c:\Users\Rodri\OneDrive\Desktop\Prueba\pokemon-mobile"
npm install
```

#### Para pokemon-app (React + Vite):
```powershell
cd "c:\Users\Rodri\OneDrive\Desktop\Prueba\pokemon-app"
npm install
```

---

## COMPILACION

### Compilar pokemon-mobile para Android:
```powershell
cd pokemon-mobile
npm run android
```

### Compilar pokemon-app (web con Vite):
```powershell
cd pokemon-app
npm run build
```

---

## VERIFICA TU PROGRESO

Después de cada paso, ejecuta nuevamente el script de validación:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process; & 'c:\Users\Rodri\OneDrive\Desktop\Prueba\validate-setup.ps1'
```

---

## REQUISITOS RESUMIDOS

**Para pokemon-mobile (React Native/Expo + Android):**
- ✓ Node.js v18+ 
- ✓ npm v9+
- ✓ Java Development Kit 17+
- ✓ Android SDK
- ✓ Todas las variables de entorno configuradas
- ✓ Dependencias npm instaladas

**Para pokemon-app (React + Vite web):**
- ✓ Node.js v18+
- ✓ npm v9+
- ✓ Dependencias npm instaladas

---

**Nota:** El Android SDK que ya tienes necesita más componentes (plataformas y build-tools adicionales), pero eso se puede hacer después cuando intentes compilar.
