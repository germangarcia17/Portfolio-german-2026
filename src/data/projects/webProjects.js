import { p, list, img, plus } from './helpers.js';

export const printerPage = {
  slug: 'product-descriptions',
  kind: 'page',
  areas: ['ecommerce', 'web'],
  org: '123tinta.es',
  title: {
    en: 'Product descriptions: printers, 3D printers and shredders',
    es: 'Descripciones de producto: impresoras, impresoras 3D y destructoras',
  },
  summary: {
    en: 'Product page descriptions I designed and coded by hand in HTML, CSS and JavaScript for three categories, within the character limit of the description field. The key information comes first, and JavaScript popups add more specifications without overloading the page.',
    es: 'Descripciones de ficha de producto que diseñé y programé a mano en HTML, CSS y JavaScript para tres categorías, dentro del límite de caracteres del campo de descripción. La información clave va primero, y unos popups en JavaScript aportan más especificaciones sin sobrecargar la página.',
  },
  cover: { src: '/images/desc-3d-printer.webp', width: 944, height: 801 },
  live: [
    {
      href: 'https://www.cartucho.es/articulos-de-oficina/impresora/impresora-tinta-a4-wifi/canon-pixma-ts705a-impresora-de-tinta.htm',
      label: { en: 'Printer', es: 'Impresora' },
    },
    {
      href: 'https://www.cartucho.es/material-de-oficina/impresion-3d/impresoras-3d/creality-3d-k2-impresora-3d.htm',
      label: { en: '3D printer', es: 'Impresora 3D' },
    },
    {
      href: 'https://www.cartucho.es/articulos-de-oficina/destructoras-de-papel/destructoras-automatica/fellowes-automax-80m-destructora-de-papel-en-particulas.htm',
      label: { en: 'Paper shredder', es: 'Destructora' },
    },
  ],
  tools: {
    en: 'HTML, CSS, JavaScript (popups handled with forEach) and Excel.',
    es: 'HTML, CSS, JavaScript (popups gestionados con forEach) y Excel.',
  },
  body: [
    p(
      'I designed and coded the product descriptions for several categories of the website. The idea is the same in all of them: keep the website’s style, put the key information first (who the product is for, a short summary and the main specifications) and move everything else into popups, so the page gives more information without getting overloaded.',
      'Diseñé y programé las descripciones de producto de varias categorías de la web. La idea es la misma en todas: mantener el estilo de la web, poner primero la información clave (para quién es el producto, un resumen corto y las especificaciones principales) y llevar el resto a popups, de forma que la página da más información sin sobrecargarse.'
    ),
    list([
      { en: 'Three categories with their own description design: printers, 3D printers and paper shredders.', es: 'Tres categorías con su propio diseño de descripción: impresoras, impresoras 3D y destructoras.' },
      { en: 'More than 500 printer pages updated.', es: 'Más de 500 fichas de impresoras actualizadas.' },
      { en: 'JavaScript popups that add extra specifications on demand.', es: 'Popups en JavaScript que añaden especificaciones extra cuando se piden.' },
      { en: 'Designs adapted to the character limit of the description field, using as little code as possible.', es: 'Diseños adaptados al límite de caracteres del campo de descripción, usando el menor código posible.' },
      { en: 'An Excel template that writes a different description for each printer from its specifications.', es: 'Una plantilla de Excel que redacta una descripción distinta para cada impresora a partir de sus especificaciones.' },
    ]),
    plus(
      'The printer description was my first contact with code, before AI tools: everything was learnt the old way, searching, reading and testing.',
      'La descripción de impresoras fue mi primer contacto con el código, antes de la IA: todo fue búsqueda y aprendizaje a la antigua, buscando, leyendo y probando.'
    ),
    {
      type: 'steps',
      items: [
        {
          title: { en: 'Printers: from a block of text to a clear layout', es: 'Impresoras: de un bloque de texto a un diseño claro' },
          summary: { en: 'Usage badges, a short summary, key specs with icons and a cable cross-sell.', es: 'Etiquetas de uso, un resumen corto, especificaciones clave con iconos y venta cruzada de cables.' },
          blocks: [
            p(
              'The previous description was a dense block of text with a plain list of features. The new one keeps the retro style of the website but puts the essentials first: who the printer is for (home, small office…), a two-line summary, the key specs with icons and a “Buy cable” button, because the USB cable is not included.',
              'La descripción anterior era un bloque de texto denso con una lista simple de características. La nueva mantiene el estilo retro de la web pero pone primero lo esencial: para quién es la impresora (hogar, oficina pequeña…), un resumen de dos líneas, las especificaciones clave con iconos y un botón de “Comprar cable”, porque el cable USB no viene incluido.'
            ),
            {
              type: 'gallery',
              items: [
                img('printer-before', { en: 'Previous printer description with dense text', es: 'Descripción anterior de impresora con texto denso' }, { en: 'Before.', es: 'Antes.' }),
                img('printer-after', { en: 'New printer description for the Canon Pixma TS705a', es: 'Nueva descripción de impresora para la Canon Pixma TS705a' }, { en: 'After.', es: 'Después.' }),
              ],
            },
          ],
        },
        {
          title: { en: 'JavaScript popups and the character limit', es: 'Popups en JavaScript y el límite de caracteres' },
          summary: { en: 'One line of code makes every popup on the page work, within the description’s character limit.', es: 'Una línea de código hace funcionar todos los popups de la página, dentro del límite de caracteres de la descripción.' },
          blocks: [
            p(
              'The secondary specifications live in popups, such as “Other specifications”, so the main description stays short. Some pages have two or three popups. Instead of writing the same code for each one, a forEach loop goes through all the popups on the page, so a single line of code makes them all work. It is a simple use of JavaScript, but it prevents problems as soon as a page has more than one popup.',
              'Las especificaciones secundarias están en popups, como “Otras especificaciones”, para que la descripción principal se mantenga corta. Algunas páginas tienen dos o tres popups. En lugar de escribir el mismo código para cada uno, un bucle forEach recorre todos los popups de la página, de forma que con una sola línea de código funcionan todos. Es un uso sencillo de JavaScript, pero previene problemas en cuanto una página tiene más de un popup.'
            ),
            p(
              'There was also a technical limit: the description field has a maximum number of characters, and the HTML, CSS and JavaScript all count towards it. The designs had to adapt to that limit, using as little code as possible.',
              'Además había un límite técnico: el campo de la descripción tiene un número máximo de caracteres, y el HTML, el CSS y el JavaScript cuentan para ese límite. Los diseños tuvieron que adaptarse a él usando el menor código posible.'
            ),
            img('printer-popup', { en: 'Popup with other specifications: paper tray, formats, compatibility and dimensions', es: 'Popup con otras especificaciones: bandeja, formatos, compatibilidad y dimensiones' }, { en: 'The “Other specifications” popup on a printer.', es: 'El popup de “Otras especificaciones” en una impresora.' }),
          ],
        },
        {
          title: { en: 'Rolling it out to 500+ printers', es: 'Aplicarlo a más de 500 impresoras' },
          summary: { en: 'An Excel template that creates description variations from the specifications.', es: 'Una plantilla de Excel que crea variaciones de la descripción a partir de las especificaciones.' },
          blocks: [
            p(
              'Later, the design was added to all printers (more than 500 references). To make that possible, I created an Excel template that does not generate code in bulk, but creates variations of the description based on each printer’s specifications. That way we could make the changes much faster without repeating a single description.',
              'Posteriormente se incluyó en todas las impresoras (más de 500 referencias). Para hacerlo posible, creé una plantilla en Excel que no genera código en masa, sino que crea variaciones de la descripción en base a las especificaciones de cada impresora. Así pudimos hacer los cambios mucho más rápido sin repetir ni una descripción.'
            ),
          ],
        },
        {
          title: { en: '3D printers', es: 'Impresoras 3D' },
          summary: { en: 'Level and type badges, a specs grid, compatible materials and a filament cross-sell.', es: 'Etiquetas de nivel y tipo, una cuadrícula de especificaciones, materiales compatibles y venta cruzada de filamentos.' },
          blocks: [
            list([
              { en: 'Badges with the user level and the type of printer (for example, advanced level and closed chamber).', es: 'Etiquetas con el nivel de usuario y el tipo de impresora (por ejemplo, nivel avanzado y cámara cerrada).' },
              { en: 'A short summary and a grid with the six specifications that matter most: volume, maximum speed, nozzle temperature, acceleration, levelling and camera.', es: 'Un resumen corto y una cuadrícula con las seis especificaciones que más importan: volumen, velocidad máxima, temperatura de boquilla, aceleración, nivelación y cámara.' },
              { en: '“See all specifications” opens the full list in a popup.', es: '“Ver todas las especificaciones” abre la lista completa en un popup.' },
              { en: 'The compatible materials, with a help icon, and a “Choose your filaments” button that links the printer with the filament category.', es: 'Los materiales compatibles, con un icono de ayuda, y un botón de “Elige tus filamentos” que une la impresora con la categoría de filamentos.' },
            ]),
            img('desc-3d-printer', { en: 'Product description of the Creality K2 3D printer', es: 'Descripción de producto de la impresora 3D Creality K2' }, { en: 'Creality K2: the 3D printer description.', es: 'Creality K2: la descripción de impresora 3D.' }),
          ],
        },
        {
          title: { en: 'Paper shredders', es: 'Destructoras de papel' },
          summary: { en: 'Usage and security badges, key features and an accessories cross-sell.', es: 'Etiquetas de uso y seguridad, características principales y venta cruzada de accesorios.' },
          blocks: [
            list([
              { en: 'Badges with the type of use (home, office…) and the security level, with an info icon next to it.', es: 'Etiquetas con el tipo de uso (hogar, oficina…) y el nivel de seguridad, con un icono de información al lado.' },
              { en: 'A short summary and the key features: cut type, particle size, shredding capacity, bin, running time and materials.', es: 'Un resumen corto y las características principales: tipo de corte, tamaño de partícula, capacidad de destrucción, papelera, tiempo de funcionamiento y materiales.' },
              { en: '“Other specifications” opens the rest in a popup.', es: '“Otras especificaciones” abre el resto en un popup.' },
              { en: 'A “Buy accessories” button to complete the shredder pack.', es: 'Un botón de “Comprar accesorios” para completar el pack de destructora.' },
            ]),
            img('desc-shredder', { en: 'Product description of the Fellowes AutoMax 80M paper shredder', es: 'Descripción de producto de la destructora Fellowes AutoMax 80M' }, { en: 'Fellowes AutoMax 80M: the shredder description.', es: 'Fellowes AutoMax 80M: la descripción de destructora.' }),
          ],
        },
      ],
    },
  ],
};

export const tuhogartech = {
  slug: 'tuhogartech',
  kind: 'page',
  areas: ['seo', 'web'],
  org: { en: 'Personal project', es: 'Proyecto personal' },
  title: { en: 'Tu Hogar Tech: an affiliate site built for SEO', es: 'Tu Hogar Tech: una web de afiliados construida para SEO' },
  summary: {
    en: 'My own Amazon affiliate project: a Next.js website with a Supabase database, 400+ SEO-optimised pages, a private admin area and a keyword strategy built on search intent.',
    es: 'Mi propio proyecto de afiliados de Amazon: una web en Next.js con base de datos Supabase, más de 400 páginas optimizadas para SEO, un área de administración privada y una estrategia de keywords basada en intención de búsqueda.',
  },
  cover: { src: '/images/tuhogartech-home.webp', width: 1600, height: 762, position: '8% 30%' },
  live: { href: 'https://tuhogartech.com/', label: { en: 'Visit tuhogartech.com', es: 'Visitar tuhogartech.com' } },
  tools: {
    en: 'Next.js, React, JavaScript, HTML, CSS, Supabase, VS Code, Google Analytics, Google Search Console, Keyword Planner, Semrush, Screaming Frog, Lighthouse and Claude.',
    es: 'Next.js, React, JavaScript, HTML, CSS, Supabase, VS Code, Google Analytics, Google Search Console, Keyword Planner, Semrush, Screaming Frog, Lighthouse y Claude.',
  },
  body: [
    p(
      'Tu Hogar Tech (“technology for the home, without inflated numbers”) is my own Amazon affiliate marketing project. I created the website, uploaded it and got it into search engines, created the content, did the SEO of more than 400 pages and blog posts, set up a Supabase database with storage, added Google Analytics and keep improving it to attract conversions.',
      'Tu Hogar Tech (“tecnología para casa, sin cifras infladas”) es mi propio proyecto de marketing de afiliados de Amazon. Creé la web, la subí y la di de alta en buscadores, creé el contenido, hice el SEO de más de 400 páginas y blogs, monté una base de datos en Supabase con storage, añadí Google Analytics y la sigo mejorando para atraer conversiones.'
    ),
    plus(
      'For Next.js and security, to fill the knowledge gaps and move the project forward faster, I used Claude for assistance and for fixing complex bugs. The rest is mine. The content is mostly written by Claude, and I review and edit it over time. For legal reasons, the images are for now custom SVGs per category, also created with AI.',
      'Para la gestión de Next.js y la seguridad, para completar el conocimiento que me falta y avanzar el proyecto más ágilmente, usé Claude como asistencia y para corregir bugs complejos. El resto es mío. El contenido está escrito en su mayoría por Claude, y yo lo reviso y edito con el tiempo. Las imágenes, por motivos legales, son por ahora SVGs personalizados por categoría, también creados con IA.',
      { en: 'How AI was used', es: 'Cómo se ha usado la IA' }
    ),
    list([
      { en: 'More than 400 SEO-optimised pages.', es: 'Más de 400 páginas optimizadas para SEO.' },
      { en: '2,000 monthly impressions and more than 100 clicks in the last month.', es: '2.000 impresiones mensuales y más de 100 clics en el último mes.' },
      { en: 'Lighthouse: 100 in SEO and 100 in performance.', es: 'Lighthouse: 100 en SEO y 100 en rendimiento.' },
      { en: 'More than 1,300 backlinks, with more in progress.', es: 'Más de 1.300 backlinks, y más en proceso.' },
      { en: 'Two blog posts a week.', es: 'Dos blogs a la semana.' },
    ]),
    {
      type: 'steps',
      items: [
        {
          title: { en: 'Building the website', es: 'Creación de la web' },
          summary: { en: 'Next.js, React, Supabase, an admin area and dynamic category and product pages.', es: 'Next.js, React, Supabase, un área de administración y páginas dinámicas de categoría y producto.' },
          blocks: [
            list([
              { en: 'Web architecture with Next.js, React, JavaScript, CSS and HTML, edited in VS Code. My own design.', es: 'Arquitectura web con Next.js, React, JavaScript, CSS y HTML, editada en VS Code. Diseño propio.' },
              { en: 'Error handling.', es: 'Gestión de errores.' },
              { en: 'Supabase as the SQL database, with optimised endpoints.', es: 'Supabase como base de datos SQL, con endpoints optimizados.' },
              { en: 'A private admin page to edit and add content and see basic statistics.', es: 'Una página de administración privada para editar y añadir contenidos y ver estadísticas básicas.' },
              { en: 'Google Analytics tracking across the whole site.', es: 'Lectores de Google Analytics en toda la web.' },
              { en: 'Pagination, and dynamic product and category pages.', es: 'Paginación y páginas de producto y categoría dinámicas.' },
              { en: 'An HTML editor to write the blog posts.', es: 'Un editor de HTML para escribir los blogs.' },
              { en: 'Search against the database.', es: 'Opción de buscar en la base de datos.' },
            ]),
          ],
        },
        {
          title: { en: 'SEO and GEO', es: 'SEO y GEO' },
          summary: { en: 'Keyword strategy by intent, metadata everywhere, and visibility in search engines and AI.', es: 'Estrategia de keywords por intención, metadata en toda la web y visibilidad en buscadores e IA.' },
          blocks: [
            list([
              { en: 'Content optimised for search engines, metadata across the whole site and indexing of the pages that matter.', es: 'Contenido optimizado para buscadores, metadata en toda la web e indexación de las páginas deseadas.' },
              { en: 'Keyword strategy split by intent: informational, transactional or commercial.', es: 'Estrategia de keywords separadas por intención: informativa, transaccional o comercial.' },
              { en: 'Keyword Planner and Semrush to plan keywords.', es: 'Keyword Planner y Semrush para planificar las palabras clave.' },
              { en: 'Google extensions for SEO optimisation; Screaming Frog and Google Search Console to find errors.', es: 'Extensiones de Google para optimizar el SEO; Screaming Frog y Google Search Console para encontrar errores.' },
              { en: 'Search Console to track traffic, rankings (in search engines and AI) and search opportunities.', es: 'Search Console para averiguar el tráfico, el posicionamiento (en buscadores e IA) y las oportunidades de búsqueda.' },
            ]),
          ],
        },
        {
          title: { en: 'Results and next steps', es: 'Resultados y próximos pasos' },
          summary: { en: '2,000 monthly impressions, 100/100 in Lighthouse SEO and performance, and 1,300+ backlinks.', es: '2.000 impresiones mensuales, 100/100 en SEO y rendimiento en Lighthouse y más de 1.300 backlinks.' },
          blocks: [
            p(
              'The site reaches 2,000 impressions per month and more than 100 clicks in the last month. In Lighthouse it scores 100 in SEO and 100 in performance, and it already has more than 1,300 backlinks, with more in progress. I also analyse results and searches, write two blog posts a week and I am optimising the site for AI search.',
              'La web alcanza 2.000 impresiones mensuales y más de 100 clics en el último mes. En Lighthouse tiene un 100 en SEO y un 100 en rendimiento, y ya cuenta con más de 1.300 backlinks, y más en proceso. Además analizo resultados y búsquedas, escribo dos blogs a la semana y estoy optimizando la web para las búsquedas en IA.'
            ),
            plus('The website is only three months old.', 'La web tiene solo 3 meses.'),
            p(
              'The plan for the future: keep optimising keywords, focus on what Google is showing us to rank, slowly gain authority and keep adding products to the catalogue.',
              'La idea a futuro: seguir optimizando keywords, centrarse en lo que Google nos muestra para posicionarnos, ir ganando autoridad poco a poco y seguir añadiendo productos al catálogo.'
            ),
          ],
        },
      ],
    },
  ],
};

export const watchout = {
  slug: 'watchout-tours',
  kind: 'page',
  areas: ['web'],
  org: { en: 'Freelance', es: 'Freelance' },
  title: { en: 'Watchout Tours: an accessible, bilingual website', es: 'Watchout Tours: una web accesible y bilingüe' },
  summary: {
    en: 'A freelance website for a tour start-up in New Zealand whose audience is blind people: fully accessible, tested with blind and low-vision users, bilingual for the Spanish and New Zealand markets, fast and indexed.',
    es: 'Una web freelance para una startup de tours en Nueva Zelanda centrada en un público de personas ciegas: totalmente accesible, probada con personas ciegas y con baja visión, bilingüe para el mercado español y neozelandés, rápida e indexada.',
  },
  cover: { src: '/images/watchout-tours.webp', width: 1600, height: 712 },
  live: { href: 'https://www.watchouttours.nz/', label: { en: 'Visit watchouttours.nz', es: 'Visitar watchouttours.nz' } },
  tools: { en: 'Google Search Console, cloud hosting and custom domains.', es: 'Google Search Console, hosting en la nube y dominios propios.' },
  body: [
    p(
      'A website for a client’s start-up project, done as a freelancer. It is a website centred on an audience of blind people, and it is aimed at both the Spanish and the New Zealand market.',
      'Una web para el proyecto startup de un cliente, como freelance. Es una web centrada en un público de personas ciegas, dirigida al mercado español y al neozelandés.'
    ),
    img('watchout-tours', { en: 'Watchout Tours homepage with a geothermal landscape', es: 'Portada de Watchout Tours con un paisaje geotérmico' }),
    {
      type: 'steps',
      items: [
        {
          title: { en: 'Two markets, two languages', es: 'Dos mercados, dos idiomas' },
          summary: { en: 'Language switch and SEO for Spanish and English.', es: 'Cambio de idioma y SEO en español e inglés.' },
          blocks: [
            p(
              'The site has a language switch and SEO for both markets, with fast pages that are indexed in search engines.',
              'La web tiene cambio de idioma y SEO para los dos mercados, con páginas rápidas e indexadas en buscadores.'
            ),
          ],
        },
        {
          title: { en: 'Launch and infrastructure', es: 'Lanzamiento e infraestructura' },
          summary: { en: 'Cloud hosting, custom domains, Search Console and contact forms.', es: 'Hosting en la nube, dominios propios, Search Console y formularios de contacto.' },
          blocks: [
            list([
              { en: 'Experience deploying pages to the cloud and connecting their domains.', es: 'Experiencia subiendo páginas a la nube y conectando sus dominios.' },
              { en: 'Monitoring with Google Search Console.', es: 'Control con Google Search Console.' },
              { en: 'Contact forms, plus a modern design with accessible contact options.', es: 'Formularios de envío, además de un diseño moderno y un contacto accesible.' },
            ]),
          ],
        },
        {
          title: { en: 'Accessibility first', es: 'Accesibilidad primero' },
          summary: { en: 'Fully accessible, optimised for screen readers and tested with real users.', es: 'Totalmente accesible, optimizada para lector de pantalla y probada con usuarios reales.' },
          blocks: [
            p(
              'The website is fully accessible for blind users, optimised for screen readers and tested with people with low vision and blindness.',
              'La web es completamente accesible para personas ciegas, optimizada para lector de pantalla y testeada con personas con baja visión y ceguera.'
            ),
          ],
        },
      ],
    },
  ],
};
