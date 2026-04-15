# CALO - Compañía Agroindustrial La Oriental

Sitio web institucional de CALO S.A.

## Deploy en Vercel (paso a paso)

### Opción A: Deploy directo (más fácil)

1. Andá a [vercel.com](https://vercel.com) y creá una cuenta (podés usar tu cuenta de GitHub o Google)
2. Subí esta carpeta completa a un repositorio en GitHub:
   - Andá a [github.com/new](https://github.com/new) y creá un repo (ej: `calo-website`)
   - Seguí las instrucciones para subir los archivos
3. En Vercel, hacé click en **"Add New Project"**
4. Conectá tu repo de GitHub
5. Vercel detecta automáticamente que es un proyecto Vite — solo hacé click en **"Deploy"**
6. En 1 minuto tenés la web online con un link tipo `calo-website.vercel.app`

### Opción B: Con Vercel CLI

```bash
npm install -g vercel
cd calo-web
npm install
vercel
```

Seguí las instrucciones en pantalla y listo.

### Conectar dominio propio

1. En el dashboard de Vercel, andá a tu proyecto → **Settings** → **Domains**
2. Agregá tu dominio (ej: `grupocalo.com.ar`)
3. Vercel te da los DNS records que tenés que configurar en tu proveedor de dominio
4. Esperá propagación DNS (puede tardar hasta 48hs, pero suele ser minutos)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador.

## Estructura del proyecto

```
calo-web/
├── public/
│   └── logo.png          ← Logo de la empresa
├── src/
│   ├── App.jsx           ← Componente principal (toda la web)
│   └── main.jsx          ← Entry point de React
├── index.html            ← HTML base con meta tags SEO
├── package.json
├── vite.config.js
└── README.md
```

## Agregar fotos

Para agregar fotos reales a la galería o al equipo:
1. Poné las imágenes en `public/` (ej: `public/equipo/agustin.jpg`)
2. Referencialas en `App.jsx` como `"/equipo/agustin.jpg"`

## Tecnología

- React 18
- Vite 6
- Deploy en Vercel (gratis)
