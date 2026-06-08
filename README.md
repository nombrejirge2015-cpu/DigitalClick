# Digital Click — Sitio Web Astro

Sitio web para **Digital Click**, ciber internet especializado en transcripciones online, La Paz Bolivia.

## Estructura del proyecto

```
digital-click/
├── src/
│   ├── pages/
│   │   └── index.astro          ← Página principal (landing)
│   ├── components/
│   │   ├── Nav.astro             ← Barra de navegación fija
│   │   ├── Hero.astro            ← Sección hero con imagen de fondo
│   │   ├── QuienesSomos.astro    ← Texto + 3 íconos de beneficios
│   │   ├── Paquetes.astro        ← Grid de tarjetas de precios
│   │   ├── Galeria.astro         ← Grid de 6 fotos del trabajo
│   │   ├── Testimonios.astro     ← 3 tarjetas con reseñas
│   │   ├── Contacto.astro        ← WhatsApp + email + formulario
│   │   └── Footer.astro          ← Logo, links, redes, copyright
│   ├── layouts/
│   │   └── Base.astro            ← HTML base con head y meta SEO
│   └── data/
│       └── config.js             ← ⭐ TODOS los datos del negocio aquí
├── public/
│   ├── images/                   ← Fotos del negocio (WebP)
│   └── favicon.ico
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## 🚀 Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en http://localhost:4321
```

## ⚙️ Personalizar el contenido

**TODO el contenido editable está en un solo archivo:**

```
src/data/config.js
```

Ahí puedes cambiar:
- Nombre, slogan, descripción del negocio
- Número de WhatsApp, email, dirección, horario
- Precios y detalles de los paquetes
- Testimonios de clientes
- Beneficios mostrados en "Quiénes Somos"
- Redes sociales

## 🖼️ Agregar fotos

Coloca tus fotos en `/public/images/` con estos nombres (formato WebP recomendado):
- `trabajo1.webp`
- `trabajo2.webp`
- `trabajo3.webp`
- `trabajo4.webp`
- `trabajo5.webp`
- `trabajo6.webp`

También cambia el `og-image.webp` para redes sociales.

## 📦 Construcción para producción

```bash
npm run build
```

Los archivos de salida quedan en `/dist/`.

## 📋 Formulario de contacto

El formulario de contacto está configurado para abrir WhatsApp con el mensaje pre-llenado. Para conectarlo a un servidor de email, edita la función en `Contacto.astro` y reemplaza la lógica de WhatsApp por una llamada a tu API.

## 🎨 Paleta de colores

| Variable CSS         | Color    | Uso                  |
|----------------------|----------|----------------------|
| `--c-primary`        | #0d3b66  | Azul oscuro principal |
| `--c-accent`         | #00b4d8  | Celeste acento       |
| `--c-accent-warm`    | #f77f00  | Naranja CTA          |
| `--c-bg`             | #f5f3ee  | Fondo general        |

Para cambiar colores, edita las variables en `src/layouts/Base.astro` en la sección `:root`.
"# DigitalClick" 
"# DigitalClick" 
"# DigitalClick" 
"# DigitalClick"  
