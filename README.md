# Node REST Webserver

Este proyecto es un servidor RESTful construido con Node.js y TypeScript, organizado en capas (domain, infrastructure, presentation) y preparado para ser usado como base para proyectos backend modernos.

## Características principales
- Arquitectura limpia por capas (Domain, Infrastructure, Presentation)
- Uso de TypeScript
- Testing con Jest
- Integración real con bases de datos (PostgreSQL vía Prisma)
- Separación clara entre entidades, casos de uso, repositorios y controladores
- Configuración por variables de entorno
- Scripts para desarrollo y producción

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repo>
   cd node-rest-webserver
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Copia el archivo de entorno y edítalo según tus necesidades:
   ```bash
   cp .env.example .env
   ```
4. (Opcional) Configura la base de datos y ejecuta migraciones:
   ```bash
   npm run prisma:migrate:dev
   ```

## Variables de entorno

El proyecto requiere las siguientes variables (ver `.env.example`):
- `PORT`: Puerto donde corre el servidor (ej: 3000)
- `PUBLIC_DIR`: Carpeta de archivos estáticos a servir
- Variables de conexión a base de datos para Prisma (ejemplo: `DATABASE_URL`)

## Uso

Levanta el servidor en modo desarrollo:
```bash
npm run dev
```

O en modo producción:
```bash
npm run build
npm start
```

## Testing

Ejecuta los tests con:
```bash
npm run test
```

## Estructura de carpetas

```
├── src/
│   ├── domain/             # Entidades, casos de uso, interfaces de repositorios y datasources
│   ├── infrastructure/     # Implementaciones concretas de datasources y repositorios
│   ├── data/               # Configuración de acceso a datos (ejemplo: postgresql)
│   └── presentation/       # Controladores, rutas HTTP y server
├── prisma/                 # Esquema y migraciones de base de datos
├── package.json            # Configuración de dependencias y scripts
├── tsconfig.json           # Configuración de TypeScript
├── .env.example            # Variables de entorno de ejemplo
└── README.md
```

El entrypoint de la app es `src/app.ts`.

## Scripts útiles
- `npm run dev`: Levanta el servidor en desarrollo
- `npm run build`: Compila a JavaScript
- `npm start`: Corre el servidor compilado
- `npm run test`: Ejecuta los tests
- `npm run prisma:migrate:dev`: Ejecuta migraciones de base de datos en entorno de desarrollo
- `npm run prisma:migrate:prod`: Ejecuta migraciones en producción

## Autor
Facfac5000-git

---

> Modifica este README según las particularidades de tu proyecto.
