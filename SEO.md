# Plan de Acción SEO — Desarrollador Web, Sistemas y Automatizaciones · Argentina
> Instrucciones para Claude Code · Basado en estudio de 76 keywords · Mayo 2026

---

## Contexto del Proyecto

Sos un desarrollador freelance en Argentina. Tu landing actual no tiene nada de SEO configurado.
Ofrecés **tres pilares de servicios** que deben posicionarse de forma independiente:

1. **Desarrollo y diseño web** — landings, sitios para pymes, tiendas online, ecommerce
2. **Automatizaciones** — WhatsApp, CRM, facturación, turnos, integraciones entre sistemas
3. **Desarrollo de sistemas desde 0** — aplicaciones web, sistemas de gestión, software a medida

**Audiencia objetivo:** Pymes y negocios locales argentinos  
**Mercados principales:** Buenos Aires, Córdoba, Rosario, Mendoza  
**Diferencial clave:** A diferencia de agencias, ofrecés los tres servicios integrados. Una pyme puede arrancar con una web, sumar automatizaciones y escalar a un sistema propio — todo con el mismo desarrollador.

---

## Nota sobre el dominio

> ⚠️ **El dominio aún no está configurado.** En todo este archivo, el placeholder `TU-DOMINIO.com` debe reemplazarse con el dominio real una vez que esté definido y apuntando al hosting.
>
> Claude Code debe **implementar todo usando `TU-DOMINIO.com` como placeholder** en cada archivo generado (robots.txt, sitemap.xml, meta tags, JSON-LD). Cuando el dueño del proyecto defina el dominio, bastará con hacer un **find & replace global** de `TU-DOMINIO.com` por el dominio real en todo el proyecto.

---

## FASE 1 — SEO Técnico Básico (Hacer primero)

### 1.1 Crear `robots.txt`

Crear el archivo `/public/robots.txt` (o en la raíz del proyecto según el framework):

```
User-agent: *
Allow: /

Sitemap: https://TU-DOMINIO.com/sitemap.xml
```

> Usar `TU-DOMINIO.com` como placeholder. Reemplazar por el dominio real cuando esté disponible.

---

### 1.2 Crear `sitemap.xml`

Crear `/public/sitemap.xml` con todas las URLs del sitio. Estructura base:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- Páginas principales -->
  <url>
    <loc>https://TU-DOMINIO.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/servicios/diseno-web-pymes</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/servicios/tienda-online-woocommerce</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/servicios/landing-page</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/servicios/desarrollo-medida</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/precios</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/portfolio</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- SEO Local por ciudad -->
  <url>
    <loc>https://TU-DOMINIO.com/diseno-web-buenos-aires</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/diseno-web-cordoba</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/diseno-web-rosario</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/diseno-web-mendoza</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Blog (agregar cada artículo cuando se publique) -->
  <url>
    <loc>https://TU-DOMINIO.com/blog/cuanto-cuesta-pagina-web-argentina-2026</loc>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/blog/cuanto-cuesta-tienda-online-argentina</loc>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://TU-DOMINIO.com/blog/woocommerce-vs-tiendanube-cual-elegir</loc>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
  </url>

</urlset>
```

---

### 1.3 Meta Tags en el `<head>` de cada página

Agregar en el `<head>` del HTML (o en el componente de layout si usa React/Next/Nuxt):

#### Página Principal (`/`)

```html
<title>Desarrollador Web, Sistemas y Automatizaciones en Argentina | Freelance para Pymes</title>
<meta name="description" content="Desarrollador freelance en Argentina: diseño web para pymes, automatizaciones de procesos y sistemas a medida. Soluciones que hacen crecer tu negocio. Presupuesto sin cargo.">
<meta name="keywords" content="desarrollador web freelance argentina, automatización de procesos pymes argentina, sistema web a medida argentina, programador freelance argentina">

<!-- Open Graph (para compartir en redes sociales) -->
<meta property="og:title" content="Desarrollador Web Freelance en Argentina | Diseño Web para Pymes">
<meta property="og:description" content="Diseño y desarrollo web profesional para pymes y negocios. Tiendas online, landing pages y sistemas a medida.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://TU-DOMINIO.com/">
<meta property="og:image" content="https://TU-DOMINIO.com/og-image.jpg">
<meta property="og:locale" content="es_AR">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Desarrollador Web Freelance en Argentina">
<meta name="twitter:description" content="Diseño y desarrollo web profesional para pymes y negocios argentinos.">

<!-- Canonical -->
<link rel="canonical" href="https://TU-DOMINIO.com/">

<!-- Indexación -->
<meta name="robots" content="index, follow">
<meta name="googlebot" content="index, follow">
```

---

### 1.4 Schema Markup (JSON-LD)

Agregar dentro de `<script type="application/ld+json">` en el `<head>`:

#### Schema para la página principal (Persona / Freelancer)

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "TU NOMBRE — Desarrollador Web Freelance",
  "description": "Desarrollador web freelance en Argentina especializado en diseño web para pymes, tiendas online y landing pages.",
  "url": "https://TU-DOMINIO.com",
  "telephone": "+54-TU-TELEFONO",
  "email": "tu@email.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Buenos Aires",
    "addressCountry": "AR"
  },
  "areaServed": ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Argentina"],
  "serviceType": ["Diseño Web", "Desarrollo Web", "Tiendas Online", "Landing Pages", "Desarrollo de Sistemas", "Automatización de Procesos", "CRM a Medida", "Integración de Sistemas"],
  "priceRange": "$$",
  "sameAs": [
    "https://www.linkedin.com/in/TU-PERFIL",
    "https://www.instagram.com/TU-PERFIL"
  ]
}
```

#### Schema para artículos de blog (agregar en cada post)

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "TÍTULO DEL ARTÍCULO",
  "description": "DESCRIPCIÓN",
  "author": {
    "@type": "Person",
    "name": "TU NOMBRE"
  },
  "datePublished": "2026-05-01",
  "dateModified": "2026-05-01",
  "publisher": {
    "@type": "Person",
    "name": "TU NOMBRE"
  }
}
```

---

### 1.5 Configuración técnica adicional

- Agregar `<html lang="es-AR">` al tag html principal
- Verificar que todas las imágenes tengan atributo `alt` descriptivo con keywords relevantes
- Agregar `<link rel="icon" href="/favicon.ico">` si no existe
- Agregar meta viewport: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Crear archivo `/public/manifest.json` básico para PWA signals

---

## FASE 2 — Optimización de la Landing Page Principal

### 2.1 Estructura H1–H3 (jerarquía de headings)

La página principal debe tener esta estructura de encabezados:

```
H1: Desarrollador Freelance en Argentina — Web, Sistemas y Automatizaciones
  H2: Soluciones digitales para pymes que quieren crecer
    H3: Diseño web, sistemas a medida y automatización en un solo lugar
  H2: Mis Servicios
    H3: Diseño Web para Pymes y Emprendedores
    H3: Tiendas Online con WooCommerce
    H3: Landing Pages para Publicidad
    H3: Automatización de Procesos (WhatsApp, CRM, facturación, turnos)
    H3: Desarrollo de Sistemas desde Cero
    H3: Integraciones entre Plataformas
  H2: ¿Por qué elegirme frente a una agencia?
  H2: Proyectos realizados (Portfolio)
  H2: Precios y Presupuestos
  H2: Contacto — Pedí tu presupuesto gratis
```

> IMPORTANTE: Solo debe existir UN H1 por página.

---

### 2.2 Keywords a incluir en la landing principal

Incorporar de forma natural en el cuerpo del texto (no spam):

**Keywords pilar — Desarrollo web (incluir sí o sí):**
- `desarrollador web freelance Argentina`
- `diseño web para pymes Argentina`
- `página web para empresas Argentina`
- `programador web freelance Argentina`

**Keywords pilar — Automatizaciones (incluir en la sección de servicios):**
- `automatización de procesos web`
- `automatización de tareas para pymes Argentina`
- `integración WhatsApp CRM para pymes Argentina`
- `CRM para pymes Argentina`

**Keywords pilar — Sistemas a medida (incluir en la sección de servicios):**
- `desarrollo a medida Argentina`
- `sistema web para empresas Argentina`
- `sistema de gestión web para pequeñas empresas`
- `programador freelance sistemas web Buenos Aires`

**Long-tail de alta conversión (incluir en copy o FAQ):**
- `cuánto cuesta una página web en Argentina`
- `presupuesto diseño web pymes Argentina`
- `contratar diseñador web freelance Argentina`
- `automatizar procesos de mi negocio Argentina`

---

### 2.3 Sección de Servicios — URLs y meta tags

Crear o enlazar desde la landing a estas páginas de servicio:

#### `/servicios/diseno-web-pymes`
```
Title: Diseño Web para Pymes en Argentina | [TU NOMBRE]
Meta description: Diseño web profesional para pymes y pequeñas empresas en Argentina. 
Páginas rápidas, mobile-first y optimizadas para Google. Presupuesto sin cargo.
H1: Diseño Web para Pymes en Argentina
```
Keywords foco: `diseño web para pymes argentina`, `página web para empresas argentina`, `diseño web profesional argentina`

#### `/servicios/tienda-online-woocommerce`
```
Title: Tiendas Online con WooCommerce en Argentina | [TU NOMBRE]
Meta description: Desarrollo de tiendas online profesionales con WooCommerce en Argentina.
Personalización total, sin límites de productos. Solicita tu presupuesto.
H1: Tiendas Online con WooCommerce en Argentina
```
Keywords foco: `desarrollador WooCommerce argentina`, `tienda online para pymes argentina`, `ecommerce a medida argentina`

#### `/servicios/landing-page`
```
Title: Landing Pages para Publicidad en Argentina | [TU NOMBRE]
Meta description: Landing pages optimizadas para Meta Ads y Google Ads en Argentina.
Páginas de alta conversión para tus campañas publicitarias.
H1: Landing Pages para Publicidad en Argentina
```
Keywords foco: `landing page argentina`, `crear landing page argentina`, `página de ventas argentina`

#### `/servicios/desarrollo-medida`
```
Title: Desarrollo Web a Medida para Empresas en Argentina | [TU NOMBRE]
Meta description: Sistemas web, CRM y aplicaciones a medida para pymes en Argentina.
Desarrollo desde cero según tus procesos. Presupuesto sin cargo.
H1: Desarrollo a Medida para Pymes en Argentina
```
Keywords foco: `desarrollo a medida argentina`, `sistema web para empresas argentina`

---

#### `/servicios/automatizaciones` ⭐ PÁGINA NUEVA — ALTA OPORTUNIDAD

```
Title: Automatización de Procesos para Pymes en Argentina | [TU NOMBRE]
Meta description: Automatizá WhatsApp, facturación, turnos, CRM y más en tu pyme argentina.
Integraciones entre sistemas y flujos automáticos que ahorran tiempo real.
H1: Automatización de Procesos para Pymes en Argentina
```
Keywords foco: `automatización de procesos web`, `automatización de tareas para pymes argentina`, `integración WhatsApp CRM para pymes argentina`, `CRM para pymes argentina`

**Contenido sugerido para esta página:**
- Qué es la automatización y por qué las pymes la necesitan en 2026
- Casos de uso concretos que ofrecés:
  - WhatsApp Business conectado al CRM (respuestas automáticas, seguimiento de leads)
  - Facturación automática integrada con AFIP / sistemas contables
  - Sistema de turnos online con recordatorios por WhatsApp/email
  - Integración entre plataformas (ecommerce + stock + contabilidad)
  - Reportes automáticos de ventas y métricas
- Cómo es el proceso de trabajo (diagnóstico → propuesta → desarrollo → soporte)
- FAQ con preguntas como "¿Necesito saber de tecnología?" / "¿Cuánto tiempo lleva?"
- CTA: "Contame qué proceso querés automatizar → presupuesto gratis en 24hs"

---

#### `/servicios/sistemas-a-medida` ⭐ PÁGINA NUEVA — BAJA COMPETENCIA

```
Title: Desarrollo de Sistemas Web desde Cero en Argentina | [TU NOMBRE]
Meta description: Desarrollo sistemas web a medida para empresas en Argentina: CRM,
gestión de stock, facturación, portales de clientes. Desde la idea hasta el deploy.
H1: Desarrollo de Sistemas Web a Medida en Argentina
```
Keywords foco: `sistema web para empresas argentina`, `sistema de gestión web para pequeñas empresas`, `programador freelance sistemas web Buenos Aires`, `desarrollo a medida argentina`

**Contenido sugerido para esta página:**
- Tipos de sistemas que desarrollás:
  - CRM (gestión de clientes, seguimiento de ventas, pipeline)
  - Sistema de stock e inventario
  - Portal de clientes / área privada
  - Sistema de facturación y presupuestos
  - Panel de administración personalizado
  - Aplicación web interna para equipos
- Stack tecnológico que usás (PHP/Laravel, Node.js, React, etc. — completar con el real)
- Proceso de desarrollo: relevamiento → wireframes → desarrollo → testing → deploy → soporte
- Por qué conviene un sistema a medida vs. software enlatado (Salesforce, SAP, etc.)
- Casos de uso reales (con o sin nombre de cliente)
- CTA: "Contame tu idea → presupuesto sin cargo"

---

### 2.4 Página de Precios (`/precios`)

Esta página captura las búsquedas más frecuentes de intención de compra.

```
Title: Precios 2026 — Web, Automatizaciones y Sistemas en Argentina | [TU NOMBRE]
Meta description: Precios reales 2026 para diseño web, automatización de procesos y
sistemas a medida en Argentina. Sin letra chica. Presupuesto personalizado sin cargo.
H1: Precios de Desarrollo Web, Sistemas y Automatizaciones en Argentina 2026
```

Incluir secciones con:
- Precio landing page básica (rango orientativo en ARS)
- Precio tienda online WooCommerce
- Precio sitio corporativo / pyme
- Precio automatización de proceso (desde diagnóstico hasta deploy)
- Precio sistema a medida desde cero (por etapas o por sprint)
- Nota: "Cada proyecto es único — estos precios son orientativos, pedí tu presupuesto"
- FAQ con preguntas tipo "¿cuánto cuesta…?" y "¿cómo se paga?"

Keywords foco: `precio desarrollo web argentina 2026`, `cuánto cuesta diseño web para pymes en argentina`, `presupuesto página web argentina`, `precio sistema web a medida argentina`

---

## FASE 3 — Estructura del Blog

### 3.1 Configuración del blog

Crear la ruta `/blog` con:
- Listado de artículos con thumbnail, título, fecha y extracto
- URL amigable tipo `/blog/slug-del-articulo`
- Meta tags individuales por artículo
- Schema Article (JSON-LD) en cada post
- Breadcrumbs: Inicio > Blog > Artículo

---

### 3.2 Artículos prioritarios a crear (ordenados por impacto SEO)

#### ARTÍCULO 1 — Alta prioridad
```
URL: /blog/cuanto-cuesta-pagina-web-argentina-2026
Title: ¿Cuánto Cuesta una Página Web en Argentina en 2026? Precios Reales
Meta description: Precios actualizados 2026 para diseño y desarrollo web en Argentina.
Landing pages, tiendas online y sitios corporativos con desglose real de costos.
H1: ¿Cuánto Cuesta una Página Web en Argentina en 2026?
```
Keyword principal: `cuánto cuesta una página web profesional en argentina` (1.000-5.000 búsquedas/mes, dificultad 45)  
Incluir: tabla de precios por tipo de proyecto, comparativa freelance vs agencia, CTA al formulario de contacto.

---

#### ARTÍCULO 2 — Alta prioridad
```
URL: /blog/cuanto-cuesta-tienda-online-argentina
Title: ¿Cuánto Cuesta una Tienda Online en Argentina? Guía 2026
Meta description: Comparativa de costos entre plataformas DIY (Tiendanube, Wix) y
desarrollo profesional con WooCommerce. Precios reales en ARS.
H1: ¿Cuánto Cuesta una Tienda Online en Argentina?
```
Keyword principal: `cuánto cuesta una tienda online en argentina` (1.000-5.000 búsquedas/mes, dificultad 42)  
Incluir: comparativa plataformas, cuándo conviene desarrollador vs DIY, casos de uso.

---

#### ARTÍCULO 3 — Alta prioridad
```
URL: /blog/woocommerce-vs-tiendanube-cual-elegir
Title: WooCommerce vs Tiendanube en Argentina: ¿Cuál Elegir en 2026?
Meta description: Comparativa completa entre WooCommerce y Tiendanube para pymes
argentinas. Pros, contras, costos y cuándo conviene cada opción.
H1: WooCommerce vs Tiendanube: ¿Cuál Elegir para tu Tienda Online?
```
Keyword principal: `WooCommerce vs Tiendanube argentina cual elegir` (200-500 búsquedas/mes, dificultad 25)  
Incluir: tabla comparativa, escenarios de uso, CTA para consultoría.

---

#### ARTÍCULO 4 — Alta prioridad ⭐ AUTOMATIZACIONES
```
URL: /blog/automatizacion-para-pymes-argentina-2026
Title: Automatización de Procesos para Pymes en Argentina: 5 Casos Reales (2026)
Meta description: Cómo automatizar WhatsApp, facturación, turnos y CRM en tu pyme
argentina. Casos de uso reales con costos orientativos y herramientas usadas.
H1: Automatización de Procesos para Pymes en Argentina en 2026
```
Keyword principal: `automatización de tareas para pymes argentina` (200-500 búsquedas/mes, dificultad 25)  
**Estructura del artículo:**
- Introducción: por qué las pymes argentinas están automatizando en 2026
- Caso 1: WhatsApp conectado al CRM (respuestas automáticas + seguimiento de leads)
- Caso 2: Facturación automática integrada con AFIP
- Caso 3: Sistema de turnos online con recordatorios automáticos
- Caso 4: Integración entre ecommerce, stock y contabilidad
- Caso 5: Reportes de ventas automáticos por email / WhatsApp
- Cuánto cuesta automatizar un proceso (rangos orientativos)
- ¿Cuándo conviene automatizar y cuándo no?
- CTA: "¿Qué proceso querés automatizar? Contame y te presupuesto sin cargo"

---

#### ARTÍCULO 5 — Alta prioridad ⭐ AUTOMATIZACIONES
```
URL: /blog/integracion-whatsapp-crm-pymes-argentina
Title: Cómo Integrar WhatsApp con tu CRM en Argentina: Guía para Pymes 2026
Meta description: Conectá WhatsApp Business con tu CRM y automatizá el seguimiento de
clientes. Guía práctica con herramientas y costos para pymes argentinas.
H1: Cómo Integrar WhatsApp con tu CRM en Argentina
```
Keyword principal: `integración WhatsApp CRM para pymes argentina` (200-500 búsquedas/mes, dificultad 28)  
**OPORTUNIDAD: demanda en auge en 2026, muy poca oferta de contenido específico.**  
Incluir: qué plataformas se pueden conectar, flujo de trabajo automático, costos, CTA.

---

#### ARTÍCULO 6 — Alta prioridad ⭐ SISTEMAS
```
URL: /blog/sistema-gestion-web-pequenas-empresas-argentina
Title: Sistema de Gestión Web para Pequeñas Empresas en Argentina: ¿Vale la Pena?
Meta description: Cuándo una pequeña empresa argentina necesita un sistema de gestión
propio. Ventajas del desarrollo a medida vs. software enlatado. Costos reales 2026.
H1: Sistema de Gestión Web para Pequeñas Empresas en Argentina
```
Keyword principal: `sistema de gestión web para pequeñas empresas` (100-200 búsquedas/mes, dificultad 20)  
**OPORTUNIDAD: nicho muy poco explotado, casi cero competencia freelance.**  
Incluir: cuándo tiene sentido desarrollar un sistema propio, qué puede incluir, proceso, cómo evitar que salga caro, CTA.

---

#### ARTÍCULO 7 — Alta prioridad ⭐ SISTEMAS
```
URL: /blog/crm-a-medida-vs-salesforce-pymes-argentina
Title: CRM a Medida vs Salesforce / HubSpot para Pymes en Argentina: ¿Cuál Conviene?
Meta description: Comparativa entre desarrollar un CRM propio y usar Salesforce o HubSpot
en Argentina. Costos reales, pros y contras para pymes con menos de 50 empleados.
H1: CRM a Medida vs. Salesforce y HubSpot en Argentina: ¿Qué Conviene a tu Pyme?
```
Keyword principal: `CRM para pymes argentina` (500-1.000 búsquedas/mes, dificultad 42)  
Incluir: tabla comparativa de costos (mensualidad Salesforce vs. desarrollo único), casos donde cada uno conviene, CTA para consultoría gratuita.

---

#### ARTÍCULO 8 — Media prioridad
```
URL: /blog/como-aparecer-en-google-mi-negocio-argentina
Title: Cómo Hacer que tu Negocio Aparezca en Google en Argentina (Guía 2026)
Meta description: Guía paso a paso para posicionar tu negocio en Google en Argentina.
SEO básico, Google My Business y tips para pymes sin presupuesto de marketing.
H1: Cómo Hacer que tu Negocio Aparezca en Google en Argentina
```
Keyword principal: `cómo hacer mi página web aparecer en Google argentina` (500-1.000 búsquedas/mes, dificultad 40)  
Incluir: Google My Business, meta tags básicos, velocidad de carga, CTA para contratar servicio SEO.

---

#### ARTÍCULO 9 — Alta prioridad
```
URL: /blog/migrar-tiendanube-a-woocommerce-argentina
Title: Cómo Migrar de Tiendanube a WooCommerce en Argentina (Guía Completa)
Meta description: Paso a paso para migrar tu tienda de Tiendanube a WooCommerce en
Argentina. Ventajas, proceso y costos del servicio de migración.
H1: Cómo Migrar de Tiendanube a WooCommerce en Argentina
```
Keyword principal: `migrar de Tiendanube a WooCommerce argentina` (100-200 búsquedas/mes, dificultad 18)  
**OPORTUNIDAD: casi sin resultados en Google.** Al final del artículo, ofrecer el servicio de migración.

---

### 3.3 Estructura interna de cada artículo de blog

Cada artículo debe seguir este esquema:

```markdown
[H1] Título principal con keyword
[Intro] 2-3 párrafos introductorios — incluir keyword principal en el primer párrafo
[H2] Subtítulo 1
  [H3] Sub-punto A
  [H3] Sub-punto B
[H2] Subtítulo 2
  ...
[H2] Preguntas Frecuentes (FAQ)
  [H3] ¿Pregunta 1?
  [H3] ¿Pregunta 2?
[H2] Conclusión
[CTA] Llamada a la acción → formulario de contacto o WhatsApp
```

---

## FASE 4 — SEO Local por Ciudad

### 4.1 Landing pages locales

Crear páginas específicas para cada ciudad. Estas páginas rankean fácil por la baja competencia en keywords locales.

#### `/diseno-web-buenos-aires`
```
Title: Diseño Web para Pymes en Buenos Aires | Desarrollador Web CABA
Meta description: Diseño y desarrollo web para pymes y empresas en Buenos Aires.
Páginas profesionales, tiendas online y landing pages. Presupuesto gratis.
H1: Diseño Web para Pymes en Buenos Aires
```
Keywords: `diseño web para pymes en Buenos Aires`, `desarrollador web freelance en Buenos Aires`

#### `/diseno-web-cordoba`
```
Title: Diseño Web en Córdoba Argentina | Desarrollador Web Freelance Córdoba
Meta description: Diseño web profesional para negocios en Córdoba. Tiendas online,
landing pages y sitios corporativos. Contacto directo con el desarrollador.
H1: Diseño Web en Córdoba, Argentina
```
Keywords: `diseño web Córdoba argentina`

#### `/diseno-web-rosario`
```
Title: Diseño Web en Rosario Argentina | Desarrollo Web para Pymes
Meta description: Desarrollo web profesional para pymes y emprendedores en Rosario.
Landing pages, tiendas online y sitios corporativos. Pedí tu presupuesto.
H1: Diseño Web en Rosario, Argentina
```
Keywords: `diseño web Rosario argentina`

#### `/diseno-web-mendoza`
```
Title: Diseño Web en Mendoza Argentina | Desarrollador Web Freelance
Meta description: Diseño y desarrollo web para negocios en Mendoza. Páginas
profesionales, mobile-first y optimizadas para Google. Presupuesto sin cargo.
H1: Diseño Web en Mendoza, Argentina
```
Keywords: `diseño web Mendoza argentina`

---

## FASE 5 — Performance y Core Web Vitals

Verificar y optimizar los siguientes puntos técnicos:

### 5.1 Velocidad de carga
- Comprimir todas las imágenes (usar WebP en lugar de JPG/PNG)
- Agregar `loading="lazy"` a todas las imágenes que no son above-the-fold
- Minificar CSS y JS
- Usar fuentes del sistema o cargar Google Fonts de forma asíncrona

### 5.2 Mobile-first
- Verificar que el diseño funcione correctamente en viewport de 375px (iPhone SE)
- Los botones de CTA deben ser fácilmente clickeables en móvil (mínimo 44x44px)
- El número de WhatsApp debe ser un `<a href="tel:...">` o `<a href="https://wa.me/...">` clickeable

### 5.3 Accesibilidad básica (ayuda al SEO)
- Todas las imágenes con `alt` descriptivo que incluya keywords cuando sea natural
- Contraste de colores adecuado (mínimo 4.5:1 para texto normal)
- Formularios con `<label>` asociados a cada `<input>`

---

## FASE 6 — Verificación y Monitoreo

### 6.1 Verificar en Google Search Console
1. Ir a https://search.google.com/search-console
2. Agregar la propiedad del dominio
3. Verificar ownership (via meta tag o DNS)
4. Enviar el sitemap: `https://TU-DOMINIO.com/sitemap.xml`

### 6.2 Meta tag de verificación de Google (agregar en el `<head>`)
```html
<meta name="google-site-verification" content="TU-CODIGO-DE-VERIFICACION">
```

### 6.3 Checklist de verificación final

Antes de dar por terminada cada fase, verificar:

- [ ] `robots.txt` accesible en `/robots.txt`
- [ ] `sitemap.xml` accesible en `/sitemap.xml` y referenciado en robots.txt
- [ ] Cada página tiene `<title>` único y `<meta name="description">` único
- [ ] Solo un `<h1>` por página
- [ ] Schema JSON-LD presente en la home y en cada artículo de blog
- [ ] `<html lang="es-AR">` configurado
- [ ] Imágenes con atributo `alt`
- [ ] Canonical tags en todas las páginas
- [ ] Open Graph tags en todas las páginas
- [ ] El sitio carga en menos de 3 segundos en mobile (verificar con PageSpeed Insights)
- [ ] Sitemap enviado a Google Search Console

---

## Resumen de Prioridades

| Prioridad | Tarea | Impacto |
|-----------|-------|---------|
| 🔴 Urgente | robots.txt + sitemap.xml | Sin esto Google no indexa bien |
| 🔴 Urgente | Meta tags en landing principal | Aparición en resultados de búsqueda |
| 🔴 Urgente | Schema JSON-LD en home | Rich snippets en Google |
| 🟠 Alta | Estructura H1–H3 correcta (3 pilares de servicio) | Relevancia de keywords |
| 🟠 Alta | Página `/servicios/automatizaciones` | Nicho con poca competencia |
| 🟠 Alta | Página `/servicios/sistemas-a-medida` | Diferenciador clave, alta rentabilidad |
| 🟠 Alta | Páginas de servicio web (diseno-web, ecommerce, landing) | Posicionamiento por servicio |
| 🟠 Alta | Página de precios `/precios` | Captura búsquedas de intención de compra |
| 🟡 Media | Blog — Artículo 1 (cuánto cuesta web) | 1.000-5.000 búsquedas/mes |
| 🟡 Media | Blog — Artículo 2 (cuánto cuesta tienda) | 1.000-5.000 búsquedas/mes |
| 🟡 Media | Blog — Artículo 4 (automatización para pymes) | Tendencia 2026, poca competencia |
| 🟡 Media | Blog — Artículo 6 (sistema gestión web pymes) | Oportunidad casi sin competencia |
| 🟡 Media | Blog — Artículo 7 (CRM a medida vs Salesforce) | Alto ticket, cliente de calidad |
| 🟢 Normal | Landing pages por ciudad (BA, Cba, Ros, Mza) | SEO local, baja competencia |
| 🟢 Normal | Blog — Artículos 3, 5, 8 y 9 | Contenido long-tail complementario |

---

## Keywords de referencia rápida — Los 3 pilares

### Pilar 1: Desarrollo Web

| Keyword | Búsquedas/mes | Dificultad | Tipo |
|---------|--------------|------------|------|
| desarrollador web freelance argentina | 500-1.000 | 45 | Transaccional |
| diseño web para pymes argentina | 500-1.000 | 48 | Transaccional |
| página web para empresas argentina | 1.000-5.000 | 58 | Transaccional |
| cuánto cuesta una página web argentina | 5.000-10.000 | 50 | Informacional |
| desarrollador WooCommerce argentina | 200-500 | 35 | Transaccional |
| landing page argentina | 1.000-5.000 | 52 | Comercial |

### Pilar 2: Automatizaciones

| Keyword | Búsquedas/mes | Dificultad | Tipo |
|---------|--------------|------------|------|
| automatización de procesos web | 500-1.000 | 38 | Informacional |
| automatización de tareas para pymes argentina | 200-500 | 25 | Informacional |
| integración WhatsApp CRM para pymes argentina | 200-500 | 28 | Informacional |
| CRM para pymes argentina | 500-1.000 | 42 | Informacional |

### Pilar 3: Sistemas a Medida

| Keyword | Búsquedas/mes | Dificultad | Tipo |
|---------|--------------|------------|------|
| desarrollo a medida argentina | 500-1.000 | 45 | Transaccional |
| sistema web para empresas argentina | 200-500 | 35 | Transaccional |
| sistema de gestión web para pequeñas empresas | 100-200 | 20 | Transaccional |
| programador freelance sistemas web Buenos Aires | 200-500 | 30 | Transaccional |

---

*Plan generado a partir del estudio SEO de 76 keywords para el mercado de desarrolladores web en Argentina — Mayo 2026*