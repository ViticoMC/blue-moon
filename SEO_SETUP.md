# SEO y Indexación - Blue Moon Studio

## Estado Actual ✅

| Componente | Estado | Ruta |
|---|---|---|
| Sitemap dinámico | ✅ | `app/sitemap.ts` → `/sitemap.xml` |
| Robots.txt | ✅ | `app/robots.ts` + `public/robots.txt` |
| Metadatos globales | ✅ | `app/layout.tsx` |
| Open Graph tags | ✅ | `app/layout.tsx` (imagen: og-image.jpg) |
| Twitter Cards | ✅ | `app/layout.tsx` |
| Schema LocalBusiness | ✅ | Dirección, teléfono, horarios, aggregateRating |
| Schema Organization | ✅ | Logo, redes sociales |
| Schema BreadcrumbList | ✅ | Navegación |
| Web Manifest (PWA) | ✅ | `public/site.webmanifest` |
| Google Search Console | ✅ | Meta tag de verificación en `<head>` |
| Favicons | ✅ | apple-touch-icon, favicon 16/32, android-chrome 192/512 |
| Imágenes OG/Logo | ✅ | og-image.jpg, logo.png (desde hero.jpg) |
| Optimización imágenes | ✅ | WebP/AVIF en next.config.mjs |

---

## 📌 Antes de desplegar en producción

Si cambias a un dominio personalizado (ej: bluemoonstudio.com), actualiza en estos archivos:

### `app/layout.tsx`
```typescript
metadataBase: new URL('https://TU-DOMINIO.COM'),
// En openGraph.images[0].url
// En twitter.images[0]
// En alternates.canonical
// En los 3 bloques JSON-LD (url, image, logo)
```

### `app/robots.ts`
```typescript
sitemap: 'https://TU-DOMINIO.COM/sitemap.xml',
```

### `public/robots.txt`
```
Sitemap: https://TU-DOMINIO.COM/sitemap.xml
```

### `app/sitemap.ts`
```typescript
const baseUrl = 'https://TU-DOMINIO.COM'
```

---

## 🚀 Despliegue en Vercel

1. Conecta tu repo a Vercel (`vercel.com/import`)
2. Configura variables de entorno en Vercel:
   - `DATABASE_URL` / `POSTGRES_URL`
   - `JWT_SECRET`
   - `SUPABASE_URL`, `SUPABASE_KEY`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
3. Despliega (`vercel --prod`)

---

## 🔍 Google Search Console (indexación)

### Paso 1 - Verifica la propiedad
1. Ve a https://search.google.com/search-console
2. Agrega tu propiedad (`https://blue-moon-snowy.vercel.app`)
3. Verifica con el **meta tag** (ya está en el `<head>`):
   ```html
   <meta name="google-site-verification" content="CiX_NM8s5PFxOHH1Vx0GcxfUlq9fgSPWUg4Kr6gjVyY" />
   ```

### Paso 2 - Envía el sitemap
1. En Google Search Console, ve a **Sitemaps** (menú izquierdo)
2. Ingresa: `sitemap.xml`
3. Haz clic en **Enviar**

### Paso 3 - Solicita indexación
1. Ve a **Inspección de URL**
2. Ingresa `https://blue-moon-snowy.vercel.app`
3. Haz clic en **Solicitar indexación**

### Paso 4 - Monitoreo
- Revisa **Cobertura** para ver URLs indexadas
- Revisa **Rendimiento** para posiciones y clics
- Revisa **Mejoras** para rich results (schema)

---

## 🧪 Testing tools
- **Lighthouse**: DevTools → Lighthouse
- **PageSpeed Insights**: https://pagespeed.web.dev
- **Rich Results Test**: https://search.google.com/test/rich-results
- **Open Graph Debugger**: https://www.opengraph.xyz

---

## 📋 Checklist post-despliegue

- [ ] Verificar que `GET /sitemap.xml` devuelva el XML correcto
- [ ] Verificar que `GET /robots.txt` tenga las reglas correctas
- [ ] Google Search Console: propiedad verificada
- [ ] Google Search Console: sitemap enviado
- [ ] Google Search Console: solicitar indexación de homepage
- [ ] Validar structured data en Rich Results Test
- [ ] Probar preview en redes sociales (Open Graph)
- [ ] Monitorear cobertura en GSC por 1-2 semanas
