# 🎭 Automatización con Playwright

Proyecto de automatización de pruebas E2E utilizando Playwright y TypeScript.

-------------------------------------------------------------------------


# 📦 Requisitos previos

Antes de iniciar asegúrate de tener instalado:

- Node.js
- Visual Studio Code
- Extensión Playwright Test for VSCode (opcional)

-------------------------------------------------------------------------


# 🚀 Instalación del proyecto

## 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

## 2. Ingresar al proyecto

```bash
cd automatizacion_con_playwright
```

## 3. Instalar dependencias

```bash
npm install
```

## 4. Instalar navegadores de Playwright

```bash
npx playwright install
```

-------------------------------------------------------------------------


# ▶️ Ejecutar pruebas

## Ejecutar todas las pruebas

```bash
npx playwright test
```

## Ejecutar una prueba específica

```bash
npx playwright test tests/login/login.spec.ts
```

## Ejecutar pruebas en modo visual

```bash
npx playwright test --headed
```

-------------------------------------------------------------------------


# 📊 Ver reporte HTML

```bash
npx playwright show-report
```

-------------------------------------------------------------------------


# 📁 Estructura del proyecto

```plaintext
automatizacion_con_playwright/
│
├── images/
│   └── pintura.jpg
│
├── tests/
│   ├── create-transactions/
│   │   └── create-transactions.spec.ts
│   │
│   ├── login/
│   │   └── login.spec.ts
│   │
│   └── registration/
│       └── registration.spec.ts
│
├── playwright-report/
├── test-results/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

-------------------------------------------------------------------------


# 🛠 Tecnologías utilizadas

- Playwright
- TypeScript
- Node.js
- Faker.js

-------------------------------------------------------------------------


# 📚 Librerías utilizadas

## Faker

Se utiliza Faker para la generación de datos dinámicos en las pruebas automatizadas.

### Instalación

```bash
npm install --save-dev @faker-js/faker
```

### Ejemplo de uso

```ts
import { faker } from '@faker-js/faker';

const username = faker.internet.username();
const email = faker.internet.email();
```
-------------------------------------------------------------------------


# ✅ Funcionalidades

- Automatización de pruebas E2E
- Ejecución de pruebas en Chromium
- Generación de reportes HTML
- Ejecución en modo headed
- Organización modular de pruebas
- Soporte para múltiples escenarios

-------------------------------------------------------------------------


# 🧪 Escenarios automatizados

## 🔐 Login
- Inicio de sesión
- Validación de credenciales

## 📝 Registro
- Registro de usuarios
- Validación de formularios

## 💳 Transacciones
- Creación de transacciones
- Validación de flujos

-------------------------------------------------------------------------

##  Recusos

dentro del proyecto existe una carpeta llamada (recursos) con los proyectos que se estan automatizando.


# 👨‍💻 Autor

Oscar Quintero