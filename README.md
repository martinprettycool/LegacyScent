# Legacy Scents

Prototipo demostrativo de catálogo de perfumería. Los precios y la disponibilidad deben confirmarse con Legacy Scents. El carrito existe durante la sesión de la página y el resumen se puede copiar.

## Ejecución local

Con Node.js 22 o superior y npm, ejecuta:

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Para verificar TypeScript y compilar para producción:

```sh
npm run build
npm run preview
```

El catálogo se importa desde `products.json`. Las fotografías principales están en `public/catalog/products/` y los flyers en `public/catalog/originals/`.

## Vercel

Importa el repositorio en Vercel y elige el preset **Vite**. Usa la raíz del repositorio, el comando de instalación `npm ci`, el comando de build `npm run build` y el directorio de salida `dist`. El proyecto puede desplegarse con Node.js 22 o 24 sin variables de entorno.

