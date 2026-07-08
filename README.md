# Mi otra pauta

Directorio de **talento técnico del gremio de la producción de eventos** en Venezuela.
Perfiles reales, habilidades verificadas y contacto directo por WhatsApp — para que la
primera opción de contratación ante cualquier necesidad sea un colega del gremio.

> Reinventarnos es nuestra mejor producción.

Proyecto sin fines de lucro. Owner y admin: **Jorge Bravo**.

---

## Estado actual — v0 (demo / Opción A)

Sitio **estático** (HTML + CSS + JS, sin build) listo para Vercel. Incluye:

- Landing con manifiesto del gremio.
- Directorio con **filtro por habilidad + buscador** (funcionan client-side).
- Botón de **WhatsApp** directo por perfil.
- Formulario **"Cargar mi perfil"** (nombre, oficios, empresa, carta de trabajo, foto).
  En esta demo el perfil se agrega en pantalla como **"pendiente"** — todavía **no persiste**
  en ninguna base de datos. Refleja el flujo real: se carga → admin aprueba → se publica.
- Tema claro/oscuro, responsive (mobile-first).

Los perfiles que se ven son **de ejemplo**. Se reemplazan por reales editando `index.html`.

---

## Estructura

```
index.html        Página (marca, manifiesto, directorio, formulario)
styles.css        Estilos (tokens de color, tema claro/oscuro)
app.js            Filtros, buscador, tema y formulario de carga
assets/logo.jpg   Logo (headset "Mi otra pauta")
vercel.json       Config de deploy (cleanUrls + cache de assets)
```

### Cómo editar contenido

- **Agregar / editar perfiles:** duplicá un bloque `<article class="card">…</article>`
  dentro de `<div class="grid" id="grid">` en `index.html`. Cada tarjeta usa
  `data-skills="…"` (claves de habilidad) y `data-search="…"` (texto para el buscador).
- **Habilidades disponibles:** definidas en `app.js` (objeto `LBL`) y en el `<select id="skill">`
  y los checkboxes del formulario en `index.html`. Si agregás una, actualizá los tres lugares.
- **Colores / tipografía:** variables CSS al inicio de `styles.css` (`:root`).

---

## Correr localmente

No necesita build. Cualquiera de estas:

```bash
# Opción simple: abrir el archivo
xdg-open index.html

# Opción con servidor local (recomendado, imita producción)
python3 -m http.server 5173
# luego abrir http://localhost:5173
```

---

## Deploy en Vercel

### Opción 1 — GitHub + Vercel (recomendado: deploy automático en cada push)

1. Crear un repo en GitHub (ej. `mi-otra-pauta`) y pushear:
   ```bash
   git remote add origin git@github.com:TU_USUARIO/mi-otra-pauta.git
   git push -u origin main
   ```
2. En https://vercel.com → **Add New… → Project** → importar el repo.
3. Framework Preset: **Other** (es estático). Root Directory: `.`.
   Build Command: *(vacío)*. Output Directory: *(vacío)*.
4. **Deploy**. Cada `git push` a `main` redeploya solo.

### Opción 2 — Vercel CLI (deploy directo, sin GitHub)

```bash
npm i -g vercel
vercel login
vercel          # preview
vercel --prod   # producción
```

### Después del primer deploy

- Cambiá `og:image` y agregá `og:url` en `index.html` a la **URL absoluta** del sitio
  (ej. `https://mi-otra-pauta.vercel.app/assets/logo.jpg`) para que la vista previa en
  WhatsApp muestre el logo.
- Dominio propio (opcional): Vercel → Settings → Domains.

---

## Roadmap

- **v0 (hoy):** estático en Vercel. Perfiles cargados a mano en `index.html`. ← *acá estamos*
- **v1 — Captura real:** Google Form para que la gente cargue su perfil + carta de trabajo.
  Aprobación manual en un Google Sheet; el sitio lee las filas "aprobadas".
- **v2 — Producto (Opción B):** migrar a **Next.js + Supabase** (Postgres + Auth).
  Panel `/admin` con login para aprobar/editar/eliminar. El formulario de carga persiste
  de verdad. Vercel sigue siendo el hosting.

Ver el plan de arquitectura y costos completo en la bóveda: `Mi otra pauta.md`.
