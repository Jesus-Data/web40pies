# 40 Pies · Web

Web estática de 40 Pies (Cox, Alicante), publicada con GitHub Pages.
Titular: DIVERSION PUNTO 2, S.L. · NIF B21968839 · Registro Mercantil de Alicante,
Sección 8, Hoja A 198194, Inscripción 1ª · IRUS 1000450624860.

## Estructura

```
/
├── index.html                 Página principal
├── menu_PonerQR_.html         Carta digital para el código QR de las mesas
├── carta-pizzeria.html        Cartas de cada local (la de pizzería es Pizza Punto;
├── carta-srab.html              su foto es assets/pizzeriapunto.jpeg)
├── carta-muelle.html
├── carta-barra.html
├── carta-casavieja.html
├── aviso-legal.html           Aviso legal y condiciones de uso (LSSI-CE)
├── politica-privacidad.html   Política de privacidad (RGPD / LOPDGDD)
├── politica-cookies.html      Política de cookies (guía AEPD)
├── .nojekyll                  Indica a GitHub Pages que sirva los archivos tal cual
└── assets/                    Fotos, vídeos y logos, y además:
    ├── css/
    │   ├── carta-base.css       Estilos de las cartas
    │   ├── comun.css            Aviso de cookies, enlaces legales y avisos de las cartas (todas las páginas)
    │   ├── home.css             Página principal
    │   ├── qr.css               Carta digital del QR
    │   └── legal.css            Textos legales
    └── js/
        ├── i18n-core.js         Selector de idiomas (portada y cartas)
        ├── i18n/                Traducciones: en, fr, de, nl, ru, pt
        ├── carta-nav.js         Menú lateral de las cartas
        ├── cookies.js           Aviso y gestor de cookies, en 7 idiomas (todas las páginas)
        ├── site.js              Fotos de reserva y enlaces externos seguros (todas las páginas)
        └── home.js              Página principal (menú, vídeo, mapa, formulario…)
```

Si sustituyes la carpeta `assets` entera, asegúrate de que la nueva también lleva
`css/` y `js/` con todos sus archivos: sin ellos la web pierde el aviso de cookies.

## ⚠️ Antes de publicar

1. Comprueba que los precios de las cartas llevan el IVA incluido y que el personal tiene
   por escrito la información de alérgenos de cada producto (la web dice que se puede pedir).
2. En la política de privacidad se dice que las conversaciones de WhatsApp que no acaben
   en reserva se borran como máximo a los 12 meses. Si lo vais a hacer de otra forma,
   cambia ese plazo.
3. En GitHub: **Settings › Pages › Enforce HTTPS** activado.

## Cómo editar

- **Cambiar un plato o un precio:** edita el `.html` de la carta. Cada plato es un
  bloque `<div class="item">…</div>`.
- **Fotos:** van en `assets/` con los nombres que ya usa el HTML. Si falta una foto,
  la web muestra un degradado con icono.
- **Textos del aviso de cookies y de los avisos legales cortos:** están en `assets/js/cookies.js`
  (diccionario `STR`, en español, inglés, francés, alemán, neerlandés, ruso y portugués).
  Los elementos con `data-ctr="clave"` se traducen solos con ese diccionario.
- **Traducir un texto nuevo de la web o de una carta:** añade la frase en español, tal
  cual aparece en el HTML, como clave en los seis archivos de `assets/js/i18n/`
  (`"Texto en español": "Traducción"`). Si el elemento no tiene una de las clases que
  traduce `i18n-core.js`, envuelve el texto en `<span class="i18n-t">…</span>`. Ojo: cada
  frase en español tiene una sola traducción en toda la web (por ejemplo, «Vegetal» está
  traducida como nombre de pizza).

## Cookies y privacidad: reglas para no romper el cumplimiento

La web solo usa una tecnología opcional: el mapa de Google Maps, que **no se carga
hasta que el visitante lo acepta**. Si en el futuro añades algo que instale cookies o
envíe datos a terceros (Google Analytics, píxel de Meta, vídeos de YouTube, widget de
Instagram…):

1. Cárgalo solo cuando `window.CookieConsent.has('terceros')` sea `true`
   (o añade una categoría nueva en `assets/js/cookies.js`).
2. Añádelo a la tabla de `politica-cookies.html` y a `politica-privacidad.html`.
3. Sube `POLICY_VERSION` en `assets/js/cookies.js` para que se vuelva a pedir permiso.
4. Añade su dominio a la línea `Content-Security-Policy` de cada página
   (si no, el navegador lo bloqueará).

**Opcional (más privacidad):** las tipografías se cargan desde Google Fonts, lo que envía
la IP del visitante a Google. Está declarado en la política de privacidad, pero puedes
alojarlas tú (google-webfonts-helper → `assets/fonts/`), quitar los `<link>` de
`fonts.googleapis.com` y el párrafo de Google Fonts de la política de privacidad.

## Seguridad

- Todas las páginas llevan una **Content-Security-Policy**: solo se cargan scripts y
  estilos de la propia web (y las tipografías de Google), solo se puede incrustar
  Google Maps en la portada y ningún formulario puede enviar datos a otro sitio.
- Ninguna página permite código en línea (sin `'unsafe-inline'`): un `<script>` o un
  `style=""` escrito dentro del HTML no se ejecutará. Todo va en `assets/css/` y `assets/js/`.
- El selector de idiomas (`assets/js/i18n-core.js`) guarda solo el código del idioma
  elegido (`40pies_lang`) y no se rompe si el navegador bloquea el almacenamiento.
- El HTML no tiene `onclick`, `onerror` ni `style=""`; todo está en `assets/css/` y `assets/js/`.
- El formulario no envía nada a ningún servidor: prepara el texto y abre WhatsApp.
- Los enlaces externos usan `rel="noopener noreferrer"`.
- **Todo lo que subas al repositorio es público** (si el repositorio es público, también
  el historial): no subas PDFs internos, hojas de cálculo, `.env` ni fotos privadas.
  El `.gitignore` ya excluye los tipos más habituales.
- La carpeta `assets/eventos/` ya no la usa la web. Si no quieres que esos carteles sigan
  siendo accesibles por su dirección, bórrala del repositorio.

## Probar en local

```
python3 -m http.server 8000
```

y entra en <http://localhost:8000>. En VS Code también sirve la extensión Live Server.
