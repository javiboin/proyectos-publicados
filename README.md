🚀 **Proyecto Demo: Listado de Aplicaciones con React + TypeScript + Vite**

Este es un proyecto de demostración que muestra cómo construir una aplicación web moderna utilizando **React**, **TypeScript** y **Vite**. El proyecto presenta un listado de aplicaciones desarrolladas por mi, cada una con su respectiva imagen, título y descripción.

---

## 🛠️ Tecnologías Utilizadas

- **React 19**: Biblioteca para construir interfaces de usuario
- **TypeScript**: Superset de JavaScript con tipado estático
- **Vite 7**: Herramienta de desarrollo ultrarrápida
- **CSS Modules**: Estilos encapsulados por componente

---

## 📂 Estructura del Proyecto

```
public-apps-ts/
├── src/
│   ├── components/
│   │   ├── Card.tsx          # Componente individual de la tarjeta
│   │   └── CardList.tsx      # Componente principal que lista las tarjetas
│   ├── App.tsx             # Componente principal de la aplicación
│   ├── main.tsx            # Punto de entrada de la aplicación
│   └── styles/             # Archivos CSS globales (opcional)
├── public/                 # Archivos estáticos
├── index.html              # Plantilla HTML principal
├── package.json            # Dependencias y scripts
└── vite.config.ts          # Configuración de Vite
```

---

## 📦 Instalación

1. **Clona el repositorio** (o descarga el código)

```bash
git clone <url-del-repositorio>
cd public-apps-ts
```

2. **Instala las dependencias**

```bash
npm install
# o
yarn install
```

---

## 🏃 Ejecución

Para iniciar el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
```

La aplicación estará disponible en `http://localhost:5173` (el puerto puede variar).

---

## 🏗️ Construcción para Producción

Para generar la versión optimizada de la aplicación:

```bash
npm run build
# o
yarn build
```

Los archivos de producción se generarán en la carpeta `dist/`.

---

## 📋 Aplicaciones Incluidas

El proyecto contiene un listado de 12 aplicaciones demo:

| # | Título | Descripción |
|---|---|---|
| 1 | **Portfolio de Desarrollador** | Mi portfolio como Desarrollador |
| 2 | **Guitar Scales** | Aprende escalas musicales |
| 3 | **Carrito de compras** | Carrito de compras consumiendo una API |
| 4 | **Gestor de Tareas** | Marca tus tareas y avanza con tu día |
| 5 | **Buscador de Películas** | Buscador de películas consumiendo una API |
| 6 | **App del Clima** | App del clima consumiendo una API |
| 7 | **Landing Page Javiboin** | Landing page en HTML, CSS y JS Vanilla |
| 8 | **App Red Social JS** | Red social en JS Vanilla |
| 9 | **Express - Heroes de la Programación** | App en Express con plantillas EJS |
| 10 | **Express - Bandas de Rock** | App en Express con plantillas EJS |
| 11 | **Acamica Proyecto Final** | Trabajo final Backend de restaurant |
| 12 | **Alkemy Proyecto Final** | Trabajo final de la Carrera de Desarrollador Backend con Node |

---

## 🎨 Componentes Clave

### `Card.tsx`

Componente reutilizable para mostrar cada aplicación:

```typescript
import styles from './Card.module.css';

type CardProps = {
  image: string;
  title: string;
  description: string;
};

export const Card: React.FC<CardProps> = ({ image, title, description }) => (
  <div className={styles.card}>
    <img src={image} alt={title} className={styles.cardImage} />
    <h3 className={styles.cardTitle}>{title}</h3>
    <p className={styles.cardDesc}>{description}</p>
  </div>
);
```

### `CardList.tsx`

Componente que renderiza todas las tarjetas:

```typescript
import { Card } from './Card';
import styles from './CardList.module.css';

type CardData = {
  image: string;
  title: string;
  description: string;
};

const cards: CardData[] = [ /* ... */ ];

export const CardList: React.FC = () => (
  <div className={styles.grid}>
    {cards.map((c, idx) => (
      <Card key={idx} image={c.image} title={c.title} description={c.description} />
    ))}
  </div>
);
```

---

## 🧪 Pruebas

Si bien este es un proyecto de demostración, puedes agregar pruebas utilizando:

- **Vitest**: Para pruebas unitarias
- **Playwright** o **Cypress**: Para pruebas end-to-end

Ejemplo de script de prueba en `package.json`:

```json
"scripts": {
  "test": "vitest",
  "test:e2e": "playwright test"
}
```

---

## 🔄 Integración Continua / Despliegue

Este proyecto puede ser fácilmente integrado con plataformas de CI/CD como:

- **GitHub Actions**
- **GitLab CI**
- **Netlify**
- **Vercel**
- **GitHub Pages**

**Ejemplo de flujo de trabajo con GitHub Actions**:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_branch: gh-pages
          publish_dir: ./dist
```

---

## 📁 Personalización

Para agregar tus propias aplicaciones:

1. **Agrega las imágenes** a la carpeta `public/` o usa URLs externas
2. **Modifica el array `cards`** en `CardList.tsx` con tus datos:

```typescript
const cards: CardData[] = [
  { image: 'nueva-app.jpg', title: 'Mi App', description: 'Descripción' },
  // ... tus otras apps
];
```

---

## 🎯 Características Destacadas

- ✅ **Tipado estático** con TypeScript para mayor seguridad
- ✅ **Desarrollo ultrarrápido** con Vite
- ✅ **Estilos modulares** para evitar conflictos
- ✅ **Código organizado** y fácil de mantener
- ✅ **Diseño responsive** para múltiples dispositivos
- ✅ **Imágenes de alta calidad** de Picsum

---

## 👨‍💻 Autor

Javier Alejandro Oyarzo - @javiboin

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia [MIT](LICENSE) (o la que aplique).

---

**¡Disfruta usando React + TypeScript + Vite!** 🚀
