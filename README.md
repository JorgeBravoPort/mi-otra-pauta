# Mi otra pauta

Directorio de **talento técnico del gremio de la producción de eventos** en Venezuela.
Perfiles reales, habilidades verificadas y contacto directo por WhatsApp — para que la
primera opción de contratación ante cualquier necesidad sea un colega del gremio.

> Reinventarnos es nuestra mejor producción.

Proyecto sin fines de lucro. Admins: Jorge Bravo, su mamá y Juan.

---

## Estado actual — v1 (estático + Supabase, solo lectura)

Sitio **estático** (un solo `index.html`, sin build) desplegado en Vercel, que **lee los
perfiles aprobados desde Supabase** (Postgres) en tiempo real.

- Landing con manifiesto del gremio.
- Directorio con **filtro por habilidad + buscador** (client-side).
- **Recomendado:** cada perfil puede mostrar quién lo recomienda + botón para contactar
  a esa persona por WhatsApp y verificar.
- Botón de **WhatsApp** directo por perfil.
- Tema claro/oscuro, responsive (mobile-first).

El formulario "Cargar perfil" es todavía una **demo en pantalla** (no persiste). Próximo
paso: canalizarlo por Google Form / insert a Supabase.

---

## Estructura

```
index.html          Todo el sitio (estilos + markup + JS inline). Lee de Supabase.
vendor/supabase.js  Cliente supabase-js (vendorizado, sin CDN en runtime).
assets/logo.jpg     Logo / favicon / preview de WhatsApp.
vercel.json         Config de deploy (cleanUrls + cache de assets).
```

## De dónde salen los perfiles

Ya **no se editan a mano en el HTML**. Viven en Supabase:

- Tabla `personas`. El sitio muestra solo los que tienen `estado = 'aprobado'`.
- Para agregar/editar/aprobar perfiles: panel de Supabase (o el futuro `/admin`).
- El SQL de creación (tabla + seguridad) está en la bóveda: `Mi otra pauta/supabase-setup.sql`.

### Config de conexión

En `index.html` (constantes `SUPABASE_URL` y `SUPABASE_KEY`):

- La `SUPABASE_KEY` es la **publishable key** (`sb_publishable_…`) — es **pública a
  propósito**, va en el navegador. Lo que protege los datos es la **Row Level Security**
  de Supabase, no ocultar la key. **Nunca** poner acá la `service_role`/secret key.

---

## Seguridad (resumen)

- El público lee **solo perfiles aprobados**, y **sin** el dato de la carta de trabajo
  (columna oculta a nivel de privilegios).
- Cargar un perfil entra como `pendiente` (no se autopublica).
- Cartas de trabajo: bucket **privado** en Supabase Storage; solo el admin las ve.
- Editar/aprobar/borrar: solo los mails admin (función `is_admin()` en la base).

---

## Deploy en Vercel

Deploy automático en cada `git push` a `main`. Preset **Other** (estático),
Build Command vacío, Output Directory vacío, Root `.`.

---

## Roadmap

- **v1 (hoy):** estático + Supabase (lectura). ← *acá estamos*
- **v1.1 — Carga real:** formulario → Google Form / insert a Supabase (queda `pendiente`).
- **v2 — Panel admin:** ruta `/admin` con login (Supabase Auth) para aprobar/editar/eliminar.

Plan completo en la bóveda: `Mi otra pauta/Mi otra pauta — Resumen del Proyecto.md`.
