# 🗺️ MapPV - Aplicación de Mapas Interactivos con Angular

<div align="center">
  
[![Angular](https://img.shields.io/badge/Angular-19.2.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)

**Una aplicación web moderna para visualizar y navegar mapas interactivos de ciudades chilenas**

[Demo en Vivo](#) • [Reportar Bug](https://github.com/tuusuario/mappv/issues) • [Solicitar Feature](https://github.com/tuusuario/mappv/issues)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Características](#-características)
- [Tecnologías](#️-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Desarrollo](#️-desarrollo)
- [Testing](#-testing)
- [Despliegue](#-despliegue)
- [Contribución](#-contribución)
- [Roadmap](#-roadmap)
- [Licencia](#-licencia)
- [Autor](#-autor)

---

## 📖 Descripción

**MapPV** es una aplicación web desarrollada con Angular 19 que integra mapas interactivos utilizando Leaflet. Permite a los usuarios buscar y visualizar diferentes ciudades de Chile mediante una interfaz intuitiva y moderna. La aplicación implementa funcionalidades de navegación fluida con animaciones de vuelo entre ubicaciones.

### ✨ Caso de Uso

Ideal para:
- 🏙️ Exploración de ciudades chilenas
- 📍 Visualización de ubicaciones geográficas
- 🎓 Proyectos educativos sobre geografía
- 🚀 Base para aplicaciones de mapas más complejas

---

## 🎯 Características

- ✅ **Mapas Interactivos**: Implementación completa de Leaflet con OpenStreetMap
- 🔍 **Búsqueda de Ciudades**: Sistema de búsqueda en tiempo real
- ✈️ **Navegación Fluida**: Animaciones de vuelo entre ubicaciones
- 📍 **Marcadores Personalizados**: Indicadores visuales en el mapa
- 🎨 **UI Moderna**: Interfaz responsiva y amigable
- ⚡ **Alto Rendimiento**: Optimizado con Angular 19
- 📱 **Responsive Design**: Adaptable a diferentes dispositivos
- 🌐 **Arquitectura Modular**: Componentes reutilizables y escalables

---

## 🛠️ Tecnologías

### Core
- **[Angular 19.2.0](https://angular.dev)** - Framework web progresivo
- **[TypeScript 5.7.2](https://www.typescriptlang.org/)** - JavaScript tipado
- **[Leaflet 1.9.4](https://leafletjs.com/)** - Biblioteca de mapas interactivos
- **[RxJS 7.8.0](https://rxjs.dev/)** - Programación reactiva

### DevDependencies
- **Angular CLI 19.2.12** - Herramientas de línea de comandos
- **Jasmine & Karma** - Framework de testing
- **TypeScript Compiler** - Compilador de TypeScript

### APIs Externas
- **[OpenStreetMap](https://www.openstreetmap.org/)** - Tiles de mapas gratuitos

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js**: >= 18.x LTS
- **npm**: >= 9.x (incluido con Node.js)
- **Angular CLI**: >= 19.x

```bash
# Verificar versiones instaladas
node --version
npm --version
ng version
```

### Instalación de Angular CLI (si no está instalado)

```bash
npm install -g @angular/cli@19
```

---

## 🚀 Instalación

### 1️⃣ Clonar el Repositorio

```bash
git clone https://github.com/tuusuario/mappv.git
cd mappv
```

### 2️⃣ Instalar Dependencias

```bash
npm install
```

### 3️⃣ Configuración (Opcional)

Si necesitas configurar API keys o parámetros personalizados, crea un archivo de entorno:

```bash
# Crear archivo de configuración (opcional)
cp src/environments/environment.example.ts src/environments/environment.ts
```

---

## 💻 Uso

### Modo Desarrollo

Inicia el servidor de desarrollo:

```bash
npm start
# o
ng serve
```

Abre tu navegador en **[http://localhost:4200](http://localhost:4200)**

La aplicación se recargará automáticamente cuando realices cambios en el código.

### Modo Desarrollo con Puerto Personalizado

```bash
ng serve --port 4300
```

### Modo Desarrollo con Host Personalizado

```bash
ng serve --host 0.0.0.0 --port 4200
```

### Funcionalidades Principales

1. **Buscar Ciudad**: Escribe el nombre de una ciudad en el buscador
2. **Navegación**: El mapa volará automáticamente a la ubicación
3. **Interacción**: Haz zoom, mueve el mapa y explora

#### Ciudades Disponibles
- 🏙️ Santiago
- 🌳 Talca
- 🏖️ Concepción
- 🏔️ Temuco

---

## 📁 Estructura del Proyecto

```
mappv/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── map/
│   │   │       ├── map.component.ts       # Componente del mapa Leaflet
│   │   │       ├── map.component.html     # Template del mapa
│   │   │       └── map.component.css      # Estilos del mapa
│   │   ├── pages/
│   │   │   └── home/
│   │   │       ├── home.component.ts      # Página principal con búsqueda
│   │   │       ├── home.component.html    # Template de búsqueda
│   │   │       └── home.component.css     # Estilos de la página
│   │   ├── app.component.ts               # Componente raíz
│   │   ├── app.routes.ts                  # Configuración de rutas
│   │   └── app.config.ts                  # Configuración de la app
│   ├── assets/                            # Recursos estáticos
│   ├── environments/                      # Configuraciones de entorno
│   └── index.html                         # HTML principal
├── angular.json                           # Configuración de Angular
├── package.json                           # Dependencias del proyecto
├── tsconfig.json                          # Configuración de TypeScript
└── README.md                              # Este archivo
```

### Componentes Principales

#### `MapComponent`
Componente encargado de:
- Inicialización del mapa Leaflet
- Configuración de tiles de OpenStreetMap
- Método `volara()` para navegación animada
- Gestión de marcadores

#### `HomeComponent`
Componente principal que:
- Maneja el formulario de búsqueda
- Almacena el diccionario de ubicaciones
- Coordina la navegación del mapa
- Gestiona la lógica de búsqueda

---

## 🛠️ Desarrollo

### Generar Componentes

```bash
# Generar un nuevo componente
ng generate component components/nombre-componente

# Generar un servicio
ng generate service services/nombre-servicio

# Generar un pipe
ng generate pipe pipes/nombre-pipe
```

### Scaffold Completo

```bash
# Ver ayuda de generación
ng generate --help

# Generar módulo con routing
ng generate module features/feature-name --routing
```

### Build de Producción

```bash
# Build optimizado
ng build

# Build con configuración específica
ng build --configuration production

# Build con análisis de bundle
ng build --stats-json
```

Los artefactos se almacenarán en `dist/mappv/`.

### Análisis del Bundle

```bash
# Instalar webpack-bundle-analyzer
npm install -D webpack-bundle-analyzer

# Analizar el build
npx webpack-bundle-analyzer dist/mappv/stats.json
```

### Modo Watch

Para desarrollo continuo:

```bash
ng build --watch --configuration development
```

---

## 🧪 Testing

### Unit Tests

Ejecutar pruebas unitarias con Jasmine y Karma:

```bash
# Ejecutar tests una vez
ng test

# Tests con coverage
ng test --code-coverage

# Tests sin navegador (headless)
ng test --browsers=ChromeHeadless
```

Los reportes de coverage se generan en `coverage/`.

### End-to-End Tests

```bash
# Configurar framework E2E (Cypress, Playwright, etc.)
ng e2e
```

### Linting

```bash
# Verificar código
ng lint
```

---

## 🚢 Despliegue

### Netlify

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Build y deploy
ng build --configuration production
netlify deploy --prod --dir=dist/mappv/browser
```

### Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### GitHub Pages

```bash
# Instalar angular-cli-ghpages
ng add angular-cli-ghpages

# Deploy
ng deploy --base-href=/mappv/
```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist/mappv/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build y ejecutar
docker build -t mappv .
docker run -p 8080:80 mappv
```

---

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Sigue estos pasos:

### 1️⃣ Fork del Proyecto

```bash
# Clonar tu fork
git clone https://github.com/tu-usuario/mappv.git
```

### 2️⃣ Crear Rama de Feature

```bash
git checkout -b feature/nueva-caracteristica
```

### 3️⃣ Commit de Cambios

```bash
git add .
git commit -m "feat: agregar nueva característica increíble"
```

### 4️⃣ Push a la Rama

```bash
git push origin feature/nueva-caracteristica
```

### 5️⃣ Abrir Pull Request

Abre un PR en GitHub describiendo tus cambios.

### Convenciones de Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bugs
- `docs:` Cambios en documentación
- `style:` Formateo de código
- `refactor:` Refactorización
- `test:` Agregar tests
- `chore:` Mantenimiento

---

## 🗺️ Roadmap

### Versión 1.0 (Actual)
- ✅ Integración básica de Leaflet
- ✅ Búsqueda de ciudades
- ✅ Navegación con animaciones

### Versión 1.1 (Próximamente)
- 🔲 Agregar más ciudades de Chile
- 🔲 Autocompletado en búsqueda
- 🔲 Filtros por región
- 🔲 Información detallada de ciudades

### Versión 2.0 (Futuro)
- 🔲 Geocodificación inversa
- 🔲 Rutas entre ciudades
- 🔲 Capas personalizables
- 🔲 Exportar ubicaciones
- 🔲 Modo oscuro
- 🔲 PWA (Progressive Web App)
- 🔲 Integración con APIs de clima

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

```
MIT License

Copyright (c) 2024 MapPV

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 👨‍💻 Autor

**Pablo Vilches Valenzuela**

- 🌐 Portfolio: [tuportfolio.com](#)
- 💼 LinkedIn: [linkedin.com/in/tuperfil](#)
- 🐙 GitHub: [@tuusuario](https://github.com/tuusuario)
- 📧 Email: tu.email@ejemplo.com

---

## 🙏 Agradecimientos

- [Angular Team](https://angular.dev) por el excelente framework
- [Leaflet](https://leafletjs.com/) por la biblioteca de mapas
- [OpenStreetMap](https://www.openstreetmap.org/) por los mapas gratuitos
- Comunidad de desarrolladores por el apoyo continuo

---

## 📚 Recursos Adicionales

- 📖 [Documentación de Angular](https://angular.dev/docs)
- 🗺️ [Documentación de Leaflet](https://leafletjs.com/reference.html)
- 🎨 [Ejemplos de Leaflet](https://leafletjs.com/examples.html)
- 🔧 [Angular CLI Reference](https://angular.dev/tools/cli)
- 📦 [npm Package](https://www.npmjs.com/package/leaflet)

---

<div align="center">

**⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub ⭐**

Hecho con ❤️ y ☕ en Chile 🇨🇱

</div>
