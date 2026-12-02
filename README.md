# Portafolio de Juan Camilo Cañas Toro

Portafolio y hoja de vida web hechos con React, TypeScript y Vite.

- `src/datos.ts`: todo el contenido. El portafolio, la hoja de vida y el PDF salen de este archivo.
- `src/main.tsx` y `src/cv.tsx`: las dos páginas.
- `.github/workflows/deploy.yml`: publicación automática en GitHub Pages con cada cambio en `main`.

## Comandos

```bash
npm install
npm run dev      # desarrollo
npm run pdf      # regenera el PDF de la hoja de vida (requiere Microsoft Edge)
npm run build    # compila a dist/
```

Las capturas usan datos de demostración.
