# Pokédex Mobile - Expo & React Native

Una aplicación Pokédex moderna desarrollada con React Native y Expo que integra la API de Pokémon con un diseño retro tipo Pokédex física.

##  Características del Proyecto

- **Versión Web**: Visualiza la Pokédex en el navegador (http://localhost:8082)
- **Versión Móvil**: Ejecuta en dispositivos Android/iOS con Expo Go
- **Diseño Unificado**: Mismo diseño retro en web y móvil
- **Generaciones Dinámicas**: Carga todas las 9 generaciones de Pokémon
- **Contador Pokéball**: Registra captura con animación retro

##  Instalación Rápida

### Requisitos Previos
- Node.js 16+ instalado
- npm 8+
- Para móvil físico: Expo Go app (descargable desde App Store o Google Play)

### 1️ Clonar el Repositorio

```bash
git clone https://github.com/RodrigoChin/Pokedex.git
cd Pokedex/pokemon-mobile
```

### 2️ Instalar Dependencias

```bash
npm install
```

 **Importante**: El proyecto usa versiones exactas pinned en `package.json` para garantizar compatibilidad. El archivo `.npmrc` está configurado con `legacy-peer-deps=true`.

##  Ejecutar en Web

```bash
npm start
```

Luego presiona `w` en la terminal para abrir en el navegador 

### Comandos disponibles:
- `npm start` - Inicia servidor de desarrollo
- `npm run web` - Abre directamente en web

##  Ejecutar en Móvil

```bash
npm start
```

### Opciones para conectar:

#### 1️ Con Expo Go (Recomendado para desarrollo rápido)
- Descarga la app "Expo Go" en Android/iOS desde App Store o Google Play
- Presiona `a` para Android o `i` para iOS en la terminal
- Escanea el código QR desde la app Expo Go
-  No requiere compilación nativa
-  Cambios reflejados al instante (hot reload)

#### 2️ Compilación Nativa Local con Dispositivo Físico

##### Para Android:

**Requisitos:**
- Android SDK (mínimo API 24)
- Java Development Kit (JDK) 11+
- Dispositivo Android conectado con "Depuración USB" activada

**Pasos:**

```bash
# 1. Habilitar Depuración USB en el dispositivo:
# Configuración > Acerca del teléfono > Toca "Número de compilación" 7 veces
# Vuelve a Configuración > Sistema > Opciones de desarrollador > Depuración USB

# 2. Conectar cable USB (elige "Transferencia de archivos")

# 3. Compilar e instalar en el dispositivo
npm run android
```

Si Android SDK no está instalado:
```bash
# Descargar Android Studio desde https://developer.android.com/studio
# O instalar SDK directamente:
# Windows: Set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\sdk
# Mac/Linux: export ANDROID_HOME=~/Android/Sdk
```

##### Para iOS (solo Mac):

**Requisitos:**
- macOS 11+
- Xcode 13+
- Dispositivo iOS conectado
- Apple Developer Account (gratuito para pruebas)

**Pasos:**

```bash
# 1. Instalar Xcode desde App Store ( tarda ~30GB)
# O instalar CLT:
xcode-select --install

# 2. Compilar para iOS
npm run ios

# 3. Seguir las instrucciones en pantalla para confiar en el certificado
```

#### 3️ Compilación con Emulador/Simulador

**Android Emulator:**
```bash
# Requiere Android Studio instalado
# Abre Android Studio > Virtual Device Manager > Crea un emulador
npm run android
```

**iOS Simulator (solo Mac):**
```bash
# Requiere Xcode instalado
npm run ios
```

### Comparativa de métodos:

| Método | Requisitos | Tiempo (herramientas instaladas) | Hot Reload | Nativo |
|--------|-----------|----------------------------------|-----------|--------|
| Expo Go | Solo app móvil | 2 min | Sí | No |
| Android (dispositivo) | Android SDK instalado | 5 min | Sí | Sí |
| iOS (dispositivo) | Xcode instalado (Mac) | 5 min | Sí | Sí |
| Android Studio (emulador) | Android Studio instalado | 10 min | Sí | Sí |
| Xcode (simulador) | Xcode instalado (Mac) | 5 min | Sí | Sí |

**Nota sobre instalación inicial:** Si necesitas instalar las herramientas desde cero (Android SDK, Xcode), los tiempos son más largos (30 min a 1 hora). Recomendamos empezar con Expo Go para desarrollo rápido.

### Teclas útiles en desarrollo (Expo):
- w - Abre en navegador web
- a - Abre en emulador Android (o dispositivo si está conectado)
- i - Abre en simulador iOS (solo Mac)
- r - Recarga la app
- m - Abre menú de opciones
- shift+m - Más herramientas
- Ctrl+C - Detiene el servidor

##  Características

 **Pokédex Funcional** - Carga dinámicamente todas las 9 generaciones
 **Listado de 151+ Pokémon** (20 iniciales de Gen 1 + Orvito personalizado)
 **Contador Pokéball** - Registra captura con animación retro
 **Información Detallada**: ID, altura, peso, tipos, stats, movimientos
 **Diseño Retro Pokédex** - Estilos 90s con colores clásicos
 **Compatible Web & Móvil** - Mismo código, dos plataformas
 **Responsivo** - Panel izquierdo/derecho adaptativo
 **Generaciones Dinámicas** - Carga Gen 2-9 con botón en web

##  Diseño & Estilos

- **Colores**: Rojo (#CC0000), Amarillo (#FFDE00), Azul (#87CEEB), Verde (#00AA00)
- **Tipografía**: Courier New (efecto Pokédex retro)
- **Layout**: Panel izquierdo (Contador) | Panel derecho (Pokémon)
- **Responsivo**: Se adapta a 2 columnas en pantallas > 1024px

##  Versiones de Dependencias (Pinned)

Las versiones están fijadas exactas en `package.json`:
- **React**: 19.1.0
- **React Native**: 0.81.5
- **Expo**: 54.0.30
- **Expo Router**: 6.0.21
- **React Native Screens**: 4.16.0

Esto garantiza que no habrá conflictos al clonar el repo.

##  Solución de Problemas

### "Cannot find module 'http-errors'" o error de dependencias
```bash
npm install
```
El archivo `.npmrc` configura automáticamente `legacy-peer-deps=true`

### Puerto 8082 en uso (web)
El sistema detecta automáticamente si el puerto está ocupado y sugiere uno alternativo.

### "Unmatched Route" en web
Recarga la página (Ctrl+R). El router se inicializa correctamente después.

### Android no detecta el dispositivo (móvil)
```bash
# En el dispositivo Android:
# 1. Configuración > Acerca de
# 2. Toca "Número de compilación" 7 veces
# 3. Vuelve a "Opciones de desarrollador"
# 4. Activa "Depuración USB"
# 5. Conecta el cable (elige "Transferencia de archivos")
npm run android
```

### Build web lento
En desarrollo, Metro Bundler compila todos los módulos. Esto es normal la primera vez.

## Estructura del Proyecto

```
pokemon-mobile/
├── app/
│   ├── _layout.tsx          # Layout raíz (Expo Router)
│   ├── index.tsx            # Punto de entrada (detecta plataforma)
│   └── index.web.tsx        # Versión web optimizada
├── components/
│   ├── Counter.tsx          # Contador Pokéball
│   ├── PokemonList.tsx      # Lista (FlatList móvil, ScrollView web)
│   ├── PokemonCard.tsx      # Card individual
│   ├── PokemonDetail.tsx    # Vista detallada
│   ├── StatBar.tsx          # Barra de stats
│   └── TypeBadge.tsx        # Badge de tipos
├── constants/
│   └── theme.ts             # Colores y estilos globales
├── types/
│   └── pokemon.ts           # Tipos TypeScript
├── utils/
│   └── colorHelpers.ts      # Utilidades de color
├── assets/
│   ├── icons/               # Iconos (si hay)
│   └── img/                 # Imágenes (orvito.png)
├── App.tsx                  # Versión móvil (para referencia)
├── package.json             # Versiones exactas pinned
├── .npmrc                   # Config: legacy-peer-deps=true
└── README.md                # Este archivo
```

##  Enlaces Útiles

- [Expo Documentation](https://docs.expo.dev)
- [React Native API](https://reactnative.dev)
- [Pokémon API](https://pokeapi.co)
- [Expo Router](https://docs.expo.dev/routing/introduction)

##  Tips de Desarrollo

1. **Hot Reload**: Los cambios se reflejan automáticamente sin recompilación
2. **Debug Web**: Abre DevTools (F12) para ver logs de la versión web
3. **Debug Móvil**: Usa `npx expo start --dev-client` para debug avanzado
4. **Generaciones**: Las nuevas generaciones cargan bajo demanda via API

##  Licencia

Abierto para uso educativo y personal. PokeAPI es de código abierto.

## Stack Tecnológico

### Web
- React 18
- Vite
- CSS3 (Grid, Flexbox, Animaciones)
- Fetch API

### Móvil
- React Native 0.73
- Expo 50
- React Native Safe Area Context
- Fetch API

##  API

**PokeAPI v2**: https://pokeapi.co/api/v2/
- **Endpoint lista**: `/pokemon?limit={generationCount}&offset={startId-1}`
- **Endpoint detalle**: `/pokemon/{id}` o `/pokemon/{name}`
- **Datos obtenidos**: ID, nombre, imagen, tipos, altura, peso, stats, habilidades, movimientos, formas, experiencia base
- **Generaciones**: Carga dinámicamente 9 generaciones (151 a 1025 Pokémon totales)
- **Optimización**: Primer request obtiene lista, segundo request obtiene detalles de cada Pokémon

##  Autor

**Rodrigo Chin**
- Email: rodrigochin@live.com.mx
- GitHub: @RodrigoChin

