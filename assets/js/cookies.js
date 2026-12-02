/* =====================================================================
   40 PIES · Aviso y gestor de consentimiento de cookies
   ---------------------------------------------------------------------
   Cumple la Guía sobre el uso de las cookies de la AEPD (2023):
   - Primera capa con ACEPTAR y RECHAZAR al mismo nivel, y CONFIGURAR.
   - Nada opcional se carga antes de que el usuario acepte.
   - Casillas desmarcadas por defecto en el panel de configuración.
   - La elección se guarda 12 meses (la AEPD recomienda un máximo de 24)
     y se vuelve a pedir si cambia la política (subir POLICY_VERSION).
   - Se puede cambiar o retirar en cualquier momento con cualquier elemento
     que tenga el atributo  data-cookie-settings  (enlace del pie).

   Idiomas: sigue el idioma activo del selector de la web (assets/js/i18n-core.js)
   o, en páginas sin selector, el del navegador. Los textos de este archivo y los
   elementos marcados con  data-ctr="clave"  se traducen con el diccionario STR.

   Categorías opcionales:
   - "terceros": mapa incrustado de Google Maps (instala cookies de Google).

   Para otros scripts:
     window.CookieConsent.has('terceros')      -> true / false
     window.CookieConsent.t('mapLoad')         -> texto en el idioma activo
     document.addEventListener('cookieconsent:change', e => e.detail)
   ===================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = '40pies_consent';
  var POLICY_VERSION = 1;                        // súbelo si cambias la política de cookies
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;    // 12 meses
  var CATEGORIES = ['terceros'];
  var LANGS = ['es', 'en', 'fr', 'de', 'nl', 'ru', 'pt'];

  /* ---------- textos ---------- */
  var STR = {
    es: {
      bannerTitle: 'Tu privacidad',
      bannerText1: 'Solo usamos almacenamiento técnico para que la web funcione y recordar tus preferencias. Si aceptas, también cargaremos el mapa de Google Maps, que instala cookies de Google (incluidas publicitarias).',
      bannerText2a: 'Puedes cambiar tu elección cuando quieras en «Configurar cookies», al pie de la página. Más información en la ',
      policyLink: 'Política de cookies',
      bannerText2b: '.',
      btnSettings: 'Configurar', btnReject: 'Rechazar', btnAccept: 'Aceptar',
      modalTitle: 'Configurar cookies',
      modalIntroA: 'Elige qué quieres permitir. Puedes cambiarlo cuando quieras desde el pie de página. Detalles en la ',
      modalIntroB: '.',
      catTechName: 'Técnicas (necesarias)', catTechAlways: 'Siempre activas',
      catTechDesc: 'Guardan en tu navegador tu elección sobre cookies y, en su caso, el idioma que elijas. Son imprescindibles y no requieren consentimiento. No se usan para analizarte ni para publicidad.',
      catThirdName: 'Contenido de terceros (Google Maps)',
      catThirdDesc: 'Permite mostrar el mapa de Google Maps dentro de la web. Al cargarlo, Google LLC / Google Ireland Ltd. puede instalar sus propias cookies (funcionamiento, seguridad, preferencias y, según su política, publicidad) y recibir tu dirección IP, con posible transferencia a EE. UU. Si lo rechazas, podrás abrir la ubicación directamente en Google Maps.',
      btnRejectAll: 'Rechazar todo', btnAcceptAll: 'Aceptar todo', btnSave: 'Guardar selección',
      legalNotice: 'Aviso legal', privacy: 'Privacidad', cookies: 'Cookies', cookieSettings: 'Configurar cookies',
      allergenQ: '¿Alergias o intolerancias?',
      allergenA: 'Pregunta a nuestro personal antes de pedir: tenemos a tu disposición la información sobre los alérgenos presentes en cada producto.',
      vat: 'Precios en euros, IVA incluido.',
      alcoholQ: 'Prohibida la venta de bebidas alcohólicas a menores de 18 años.',
      alcoholA: 'Consume con responsabilidad.',
      mapTitle: 'Mapa de Google Maps',
      mapDesc: 'Al cargar el mapa, Google recibirá tu dirección IP y podrá instalar cookies propias en tu navegador.',
      mapMore: 'Más información', mapLoad: 'Cargar mapa', mapHide: 'Ocultar mapa',
      resNote: 'Reseñas copiadas literalmente de nuestra ficha pública de Google Maps, sin modificar su texto. No verificamos si sus autores han visitado el local; puedes consultar todas las reseñas, positivas y negativas, en Google.',
      consentA: 'He leído la', privacyPolicy: 'Política de privacidad',
      consentB: 'y acepto que mis datos se usen para responder a mi consulta.',
      telInvalid: 'Introduce un teléfono válido (al menos 9 cifras).'
    },
    en: {
      bannerTitle: 'Your privacy',
      bannerText1: 'We only use technical storage to make the website work and remember your preferences. If you accept, we will also load the Google Maps map, which sets Google cookies (including advertising cookies).',
      bannerText2a: 'You can change your choice at any time under “Cookie settings” at the bottom of the page. More information in our ',
      policyLink: 'Cookie Policy',
      bannerText2b: ' (in Spanish).',
      btnSettings: 'Settings', btnReject: 'Reject', btnAccept: 'Accept',
      modalTitle: 'Cookie settings',
      modalIntroA: 'Choose what you want to allow. You can change it at any time from the bottom of the page. Details in our ',
      modalIntroB: ' (in Spanish).',
      catTechName: 'Technical (necessary)', catTechAlways: 'Always active',
      catTechDesc: 'They store your cookie choice in your browser and, where applicable, the language you select. They are essential and do not require consent. They are not used for analytics or advertising.',
      catThirdName: 'Third-party content (Google Maps)',
      catThirdDesc: 'Shows the Google Maps map within the website. When it loads, Google LLC / Google Ireland Ltd. may set its own cookies (functionality, security, preferences and, according to its policy, advertising) and receive your IP address, with a possible transfer to the USA. If you reject it, you can still open the location directly in Google Maps.',
      btnRejectAll: 'Reject all', btnAcceptAll: 'Accept all', btnSave: 'Save selection',
      legalNotice: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies', cookieSettings: 'Cookie settings',
      allergenQ: 'Allergies or intolerances?',
      allergenA: 'Please ask our staff before ordering: allergen information for every product is available on request.',
      vat: 'Prices in euros, VAT included.',
      alcoholQ: 'Alcoholic drinks are not sold to anyone under 18.',
      alcoholA: 'Please drink responsibly.',
      mapTitle: 'Google Maps map',
      mapDesc: 'If you load the map, Google will receive your IP address and may set its own cookies in your browser.',
      mapMore: 'More information', mapLoad: 'Load map', mapHide: 'Hide map',
      resNote: 'Reviews copied word for word from our public Google Maps listing, without editing. We do not verify whether their authors have visited us; you can read all reviews, positive and negative, on Google.',
      consentA: 'I have read the', privacyPolicy: 'Privacy Policy (in Spanish)',
      consentB: 'and agree to my data being used to answer my enquiry.',
      telInvalid: 'Please enter a valid phone number (at least 9 digits).'
    },
    fr: {
      bannerTitle: 'Votre vie privée',
      bannerText1: 'Nous utilisons uniquement un stockage technique pour faire fonctionner le site et mémoriser vos préférences. Si vous acceptez, nous chargerons aussi la carte Google Maps, qui installe des cookies de Google (y compris publicitaires).',
      bannerText2a: 'Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies », en bas de page. Plus d’informations dans notre ',
      policyLink: 'politique de cookies',
      bannerText2b: ' (en espagnol).',
      btnSettings: 'Paramétrer', btnReject: 'Refuser', btnAccept: 'Accepter',
      modalTitle: 'Paramètres des cookies',
      modalIntroA: 'Choisissez ce que vous souhaitez autoriser. Vous pouvez le modifier à tout moment en bas de page. Détails dans notre ',
      modalIntroB: ' (en espagnol).',
      catTechName: 'Techniques (nécessaires)', catTechAlways: 'Toujours actifs',
      catTechDesc: 'Ils enregistrent dans votre navigateur votre choix concernant les cookies et, le cas échéant, la langue choisie. Ils sont indispensables et ne nécessitent pas de consentement. Ils ne servent ni à l’analyse ni à la publicité.',
      catThirdName: 'Contenu tiers (Google Maps)',
      catThirdDesc: 'Permet d’afficher la carte Google Maps sur le site. Lors de son chargement, Google LLC / Google Ireland Ltd. peut installer ses propres cookies (fonctionnement, sécurité, préférences et, selon sa politique, publicité) et recevoir votre adresse IP, avec un possible transfert vers les États-Unis. Si vous refusez, vous pourrez ouvrir l’emplacement directement dans Google Maps.',
      btnRejectAll: 'Tout refuser', btnAcceptAll: 'Tout accepter', btnSave: 'Enregistrer la sélection',
      legalNotice: 'Mentions légales', privacy: 'Confidentialité', cookies: 'Cookies', cookieSettings: 'Paramètres des cookies',
      allergenQ: 'Allergies ou intolérances ?',
      allergenA: 'Demandez à notre personnel avant de commander : les informations sur les allergènes de chaque produit sont à votre disposition.',
      vat: 'Prix en euros, TVA incluse.',
      alcoholQ: 'Vente d’alcool interdite aux mineurs de moins de 18 ans.',
      alcoholA: 'À consommer avec modération.',
      mapTitle: 'Carte Google Maps',
      mapDesc: 'Si vous chargez la carte, Google recevra votre adresse IP et pourra installer ses propres cookies dans votre navigateur.',
      mapMore: 'En savoir plus', mapLoad: 'Charger la carte', mapHide: 'Masquer la carte',
      resNote: 'Avis copiés mot pour mot depuis notre fiche publique Google Maps, sans modification. Nous ne vérifions pas si leurs auteurs nous ont rendu visite ; vous pouvez consulter tous les avis, positifs et négatifs, sur Google.',
      consentA: 'J’ai lu la', privacyPolicy: 'politique de confidentialité (en espagnol)',
      consentB: 'et j’accepte que mes données soient utilisées pour répondre à ma demande.',
      telInvalid: 'Saisissez un numéro de téléphone valide (au moins 9 chiffres).'
    },
    de: {
      bannerTitle: 'Ihre Privatsphäre',
      bannerText1: 'Wir verwenden nur technischen Speicher, damit die Website funktioniert und Ihre Einstellungen gespeichert werden. Wenn Sie zustimmen, laden wir auch die Google-Maps-Karte, die Cookies von Google setzt (auch zu Werbezwecken).',
      bannerText2a: 'Sie können Ihre Auswahl jederzeit unter „Cookie-Einstellungen“ unten auf der Seite ändern. Mehr dazu in unserer ',
      policyLink: 'Cookie-Richtlinie',
      bannerText2b: ' (auf Spanisch).',
      btnSettings: 'Einstellungen', btnReject: 'Ablehnen', btnAccept: 'Akzeptieren',
      modalTitle: 'Cookie-Einstellungen',
      modalIntroA: 'Wählen Sie, was Sie erlauben möchten. Sie können es jederzeit unten auf der Seite ändern. Details in unserer ',
      modalIntroB: ' (auf Spanisch).',
      catTechName: 'Technisch (notwendig)', catTechAlways: 'Immer aktiv',
      catTechDesc: 'Sie speichern in Ihrem Browser Ihre Cookie-Auswahl und gegebenenfalls die gewählte Sprache. Sie sind unbedingt erforderlich und benötigen keine Einwilligung. Sie werden weder für Analysen noch für Werbung verwendet.',
      catThirdName: 'Inhalte Dritter (Google Maps)',
      catThirdDesc: 'Ermöglicht die Anzeige der Google-Maps-Karte auf der Website. Beim Laden kann Google LLC / Google Ireland Ltd. eigene Cookies setzen (Funktion, Sicherheit, Einstellungen und laut eigener Richtlinie Werbung) und Ihre IP-Adresse erhalten, ggf. mit Übermittlung in die USA. Wenn Sie ablehnen, können Sie den Standort direkt in Google Maps öffnen.',
      btnRejectAll: 'Alle ablehnen', btnAcceptAll: 'Alle akzeptieren', btnSave: 'Auswahl speichern',
      legalNotice: 'Impressum', privacy: 'Datenschutz', cookies: 'Cookies', cookieSettings: 'Cookie-Einstellungen',
      allergenQ: 'Allergien oder Unverträglichkeiten?',
      allergenA: 'Fragen Sie bitte vor der Bestellung unser Personal: Informationen zu den Allergenen jedes Produkts stehen Ihnen zur Verfügung.',
      vat: 'Preise in Euro inkl. MwSt.',
      alcoholQ: 'Kein Verkauf alkoholischer Getränke an Personen unter 18 Jahren.',
      alcoholA: 'Bitte verantwortungsvoll genießen.',
      mapTitle: 'Google-Maps-Karte',
      mapDesc: 'Wenn Sie die Karte laden, erhält Google Ihre IP-Adresse und kann eigene Cookies in Ihrem Browser setzen.',
      mapMore: 'Mehr erfahren', mapLoad: 'Karte laden', mapHide: 'Karte ausblenden',
      resNote: 'Bewertungen wortgetreu aus unserem öffentlichen Google-Maps-Eintrag übernommen, ohne Änderungen. Wir prüfen nicht, ob die Verfasser uns besucht haben; alle Bewertungen, positive wie negative, finden Sie bei Google.',
      consentA: 'Ich habe die', privacyPolicy: 'Datenschutzerklärung (auf Spanisch)',
      consentB: 'gelesen und bin damit einverstanden, dass meine Daten zur Beantwortung meiner Anfrage verwendet werden.',
      telInvalid: 'Bitte geben Sie eine gültige Telefonnummer ein (mindestens 9 Ziffern).'
    },
    nl: {
      bannerTitle: 'Jouw privacy',
      bannerText1: 'We gebruiken alleen technische opslag om de website te laten werken en je voorkeuren te onthouden. Als je akkoord gaat, laden we ook de kaart van Google Maps, die cookies van Google plaatst (ook voor advertenties).',
      bannerText2a: 'Je kunt je keuze altijd wijzigen via ‘Cookie-instellingen’ onderaan de pagina. Meer informatie in ons ',
      policyLink: 'cookiebeleid',
      bannerText2b: ' (in het Spaans).',
      btnSettings: 'Instellingen', btnReject: 'Weigeren', btnAccept: 'Accepteren',
      modalTitle: 'Cookie-instellingen',
      modalIntroA: 'Kies wat je wilt toestaan. Je kunt dit altijd wijzigen onderaan de pagina. Details in ons ',
      modalIntroB: ' (in het Spaans).',
      catTechName: 'Technisch (noodzakelijk)', catTechAlways: 'Altijd actief',
      catTechDesc: 'Ze bewaren in je browser je cookiekeuze en, indien van toepassing, de gekozen taal. Ze zijn noodzakelijk en vereisen geen toestemming. Ze worden niet gebruikt voor analyse of advertenties.',
      catThirdName: 'Inhoud van derden (Google Maps)',
      catThirdDesc: 'Toont de kaart van Google Maps op de website. Bij het laden kan Google LLC / Google Ireland Ltd. eigen cookies plaatsen (werking, beveiliging, voorkeuren en, volgens zijn beleid, advertenties) en je IP-adres ontvangen, mogelijk met doorgifte naar de VS. Als je weigert, kun je de locatie rechtstreeks in Google Maps openen.',
      btnRejectAll: 'Alles weigeren', btnAcceptAll: 'Alles accepteren', btnSave: 'Selectie opslaan',
      legalNotice: 'Juridische kennisgeving', privacy: 'Privacy', cookies: 'Cookies', cookieSettings: 'Cookie-instellingen',
      allergenQ: 'Allergieën of intoleranties?',
      allergenA: 'Vraag het ons personeel voordat je bestelt: informatie over de allergenen in elk product is beschikbaar.',
      vat: 'Prijzen in euro, inclusief btw.',
      alcoholQ: 'Geen verkoop van alcoholische dranken aan personen onder de 18 jaar.',
      alcoholA: 'Geniet, maar drink met mate.',
      mapTitle: 'Kaart van Google Maps',
      mapDesc: 'Als je de kaart laadt, ontvangt Google je IP-adres en kan het eigen cookies in je browser plaatsen.',
      mapMore: 'Meer informatie', mapLoad: 'Kaart laden', mapHide: 'Kaart verbergen',
      resNote: 'Reviews letterlijk overgenomen van onze openbare vermelding op Google Maps, zonder wijzigingen. We controleren niet of de schrijvers ons hebben bezocht; alle reviews, positief en negatief, vind je op Google.',
      consentA: 'Ik heb het', privacyPolicy: 'privacybeleid (in het Spaans)',
      consentB: 'gelezen en ga ermee akkoord dat mijn gegevens worden gebruikt om mijn vraag te beantwoorden.',
      telInvalid: 'Vul een geldig telefoonnummer in (minstens 9 cijfers).'
    },
    ru: {
      bannerTitle: 'Ваша конфиденциальность',
      bannerText1: 'Мы используем только техническое хранилище, чтобы сайт работал и запоминал ваши настройки. Если вы согласитесь, мы также загрузим карту Google Maps, которая устанавливает файлы cookie Google (в том числе рекламные).',
      bannerText2a: 'Вы можете изменить свой выбор в любой момент в разделе «Настройки cookie» внизу страницы. Подробнее — в нашей ',
      policyLink: 'Политике cookie',
      bannerText2b: ' (на испанском).',
      btnSettings: 'Настроить', btnReject: 'Отклонить', btnAccept: 'Принять',
      modalTitle: 'Настройки cookie',
      modalIntroA: 'Выберите, что вы разрешаете. Это можно изменить в любой момент внизу страницы. Подробнее — в нашей ',
      modalIntroB: ' (на испанском).',
      catTechName: 'Технические (необходимые)', catTechAlways: 'Всегда активны',
      catTechDesc: 'Сохраняют в вашем браузере ваш выбор в отношении cookie и, при необходимости, выбранный язык. Они необходимы и не требуют согласия. Не используются для аналитики или рекламы.',
      catThirdName: 'Сторонний контент (Google Maps)',
      catThirdDesc: 'Позволяет показывать карту Google Maps на сайте. При её загрузке Google LLC / Google Ireland Ltd. может устанавливать собственные файлы cookie (работа, безопасность, настройки и, согласно своей политике, реклама) и получать ваш IP-адрес с возможной передачей данных в США. Если вы откажетесь, вы сможете открыть адрес прямо в Google Maps.',
      btnRejectAll: 'Отклонить все', btnAcceptAll: 'Принять все', btnSave: 'Сохранить выбор',
      legalNotice: 'Правовая информация', privacy: 'Конфиденциальность', cookies: 'Cookie', cookieSettings: 'Настройки cookie',
      allergenQ: 'Аллергия или непереносимость?',
      allergenA: 'Спросите наш персонал перед заказом: информация об аллергенах в каждом продукте доступна по запросу.',
      vat: 'Цены в евро, включая НДС.',
      alcoholQ: 'Продажа алкогольных напитков лицам до 18 лет запрещена.',
      alcoholA: 'Употребляйте ответственно.',
      mapTitle: 'Карта Google Maps',
      mapDesc: 'При загрузке карты Google получит ваш IP-адрес и может установить свои файлы cookie в вашем браузере.',
      mapMore: 'Подробнее', mapLoad: 'Загрузить карту', mapHide: 'Скрыть карту',
      resNote: 'Отзывы дословно скопированы из нашей общедоступной карточки в Google Maps без изменений. Мы не проверяем, посещали ли нас их авторы; все отзывы, положительные и отрицательные, можно прочитать в Google.',
      consentA: 'Я прочитал(а)', privacyPolicy: 'Политику конфиденциальности (на испанском)',
      consentB: 'и согласен(на) на использование моих данных для ответа на мой запрос.',
      telInvalid: 'Введите действительный номер телефона (не менее 9 цифр).'
    },
    pt: {
      bannerTitle: 'A sua privacidade',
      bannerText1: 'Usamos apenas armazenamento técnico para que o site funcione e para lembrar as suas preferências. Se aceitar, também carregaremos o mapa do Google Maps, que instala cookies da Google (incluindo publicitários).',
      bannerText2a: 'Pode alterar a sua escolha a qualquer momento em «Configurar cookies», no fundo da página. Mais informações na nossa ',
      policyLink: 'Política de cookies',
      bannerText2b: ' (em espanhol).',
      btnSettings: 'Configurar', btnReject: 'Rejeitar', btnAccept: 'Aceitar',
      modalTitle: 'Configurar cookies',
      modalIntroA: 'Escolha o que quer permitir. Pode alterá-lo a qualquer momento no fundo da página. Detalhes na nossa ',
      modalIntroB: ' (em espanhol).',
      catTechName: 'Técnicas (necessárias)', catTechAlways: 'Sempre ativas',
      catTechDesc: 'Guardam no seu navegador a sua escolha sobre cookies e, se aplicável, o idioma escolhido. São imprescindíveis e não requerem consentimento. Não são usadas para análise nem publicidade.',
      catThirdName: 'Conteúdo de terceiros (Google Maps)',
      catThirdDesc: 'Permite mostrar o mapa do Google Maps no site. Ao carregá-lo, a Google LLC / Google Ireland Ltd. pode instalar os seus próprios cookies (funcionamento, segurança, preferências e, segundo a sua política, publicidade) e receber o seu endereço IP, com possível transferência para os EUA. Se o rejeitar, poderá abrir a localização diretamente no Google Maps.',
      btnRejectAll: 'Rejeitar tudo', btnAcceptAll: 'Aceitar tudo', btnSave: 'Guardar seleção',
      legalNotice: 'Aviso legal', privacy: 'Privacidade', cookies: 'Cookies', cookieSettings: 'Configurar cookies',
      allergenQ: 'Alergias ou intolerâncias?',
      allergenA: 'Pergunte ao nosso pessoal antes de pedir: temos à sua disposição a informação sobre os alergénios presentes em cada produto.',
      vat: 'Preços em euros, IVA incluído.',
      alcoholQ: 'Proibida a venda de bebidas alcoólicas a menores de 18 anos.',
      alcoholA: 'Beba com moderação.',
      mapTitle: 'Mapa do Google Maps',
      mapDesc: 'Ao carregar o mapa, a Google receberá o seu endereço IP e poderá instalar os seus próprios cookies no seu navegador.',
      mapMore: 'Mais informações', mapLoad: 'Carregar mapa', mapHide: 'Ocultar mapa',
      resNote: 'Avaliações copiadas literalmente da nossa ficha pública no Google Maps, sem alterações. Não verificamos se os seus autores nos visitaram; pode consultar todas as avaliações, positivas e negativas, no Google.',
      consentA: 'Li a', privacyPolicy: 'Política de privacidade (em espanhol)',
      consentB: 'e aceito que os meus dados sejam usados para responder ao meu pedido.',
      telInvalid: 'Introduza um número de telefone válido (pelo menos 9 dígitos).'
    }
  };

  /* ---------- idioma activo ---------- */
  function pick(code) {
    code = String(code || '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(code) !== -1 ? code : '';
  }

  function currentLang() {
    var I = window.I18N;
    if (I) {
      // Página con selector de idioma: se intenta leer su idioma activo
      var l = '';
      try {
        l = pick(I.lang) || pick(I.current) || pick(I.currentLang) ||
            pick(typeof I.getLang === 'function' ? I.getLang() : '') ||
            pick(typeof I.getLanguage === 'function' ? I.getLanguage() : '');
      } catch (e) { l = ''; }
      return l || pick(document.documentElement.getAttribute('lang')) || 'es';
    }
    // Página sin selector (carta del QR, textos legales): idioma del navegador
    var list = navigator.languages || [navigator.language || 'es'];
    for (var i = 0; i < list.length; i++) { var c = pick(list[i]); if (c) return c; }
    return 'es';
  }

  var lang = currentLang();
  function t(key) { return (STR[lang] && STR[lang][key]) || STR.es[key] || ''; }

  function applyTranslations() {
    document.querySelectorAll('[data-ctr]').forEach(function (el) {
      var txt = t(el.getAttribute('data-ctr'));
      if (txt) el.textContent = txt;
    });
  }

  /* ---------- almacenamiento ---------- */
  var state = null;          // { terceros: bool, ts: number } o null si no hay decisión
  var bannerEl = null;
  var overlayEl = null;
  var lastFocus = null;

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.v !== POLICY_VERSION || typeof data.ts !== 'number') return null;
      if (Date.now() - data.ts > MAX_AGE_MS) return null;
      return { terceros: data.terceros === true, ts: data.ts };
    } catch (e) {
      return null;
    }
  }

  function save(prefs) {
    state = { terceros: prefs.terceros === true, ts: Date.now() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: POLICY_VERSION, ts: state.ts, terceros: state.terceros
      }));
    } catch (e) {
      /* Si el navegador bloquea el almacenamiento, la elección vale solo para esta página. */
    }
    hideBanner();
    closeSettings();
    var detail = { terceros: state.terceros };
    var ev;
    try {
      ev = new CustomEvent('cookieconsent:change', { detail: detail });
    } catch (e) {
      ev = document.createEvent('CustomEvent');
      ev.initCustomEvent('cookieconsent:change', false, false, detail);
    }
    document.dispatchEvent(ev);
  }

  function has(category) {
    return !!(state && CATEGORIES.indexOf(category) !== -1 && state[category] === true);
  }

  /* ---------- utilidades DOM (sin innerHTML) ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') node.textContent = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function btn(label, cls, onClick) {
    var b = el('button', { type: 'button', class: cls, text: label });
    b.addEventListener('click', onClick);
    return b;
  }

  function policyLink() {
    return el('a', { href: 'politica-cookies.html', text: t('policyLink') });
  }

  /* ---------- primera capa: aviso ---------- */
  function showBanner() {
    if (bannerEl) return;
    bannerEl = el('div', {
      class: 'cc-banner', role: 'dialog', 'aria-modal': 'false', lang: lang,
      'aria-labelledby': 'cc-title', 'aria-describedby': 'cc-desc'
    }, [
      el('h2', { class: 'cc-title', id: 'cc-title', text: t('bannerTitle') }),
      el('p', { class: 'cc-text', id: 'cc-desc', text: t('bannerText1') }),
      el('p', { class: 'cc-text' }, [t('bannerText2a'), policyLink(), t('bannerText2b')]),
      el('div', { class: 'cc-actions' }, [
        btn(t('btnSettings'), 'cc-btn cc-btn-ghost', openSettings),
        btn(t('btnReject'), 'cc-btn', function () { save({ terceros: false }); }),
        btn(t('btnAccept'), 'cc-btn', function () { save({ terceros: true }); })
      ])
    ]);
    if (overlayEl) bannerEl.hidden = true;
    document.body.appendChild(bannerEl);
  }

  function hideBanner() {
    if (bannerEl && bannerEl.parentNode) bannerEl.parentNode.removeChild(bannerEl);
    bannerEl = null;
  }

  /* ---------- segunda capa: panel de configuración ---------- */
  function openSettings(preset) {
    if (overlayEl) return;
    lastFocus = document.activeElement;

    var toggle = el('input', { type: 'checkbox', id: 'cc-terceros', 'aria-describedby': 'cc-terceros-desc' });
    toggle.checked = typeof preset === 'boolean' ? preset : has('terceros');

    var modal = el('div', {
      class: 'cc-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cc-modal-title', lang: lang
    }, [
      el('h2', { class: 'cc-title', id: 'cc-modal-title', text: t('modalTitle') }),
      el('p', { class: 'cc-text' }, [t('modalIntroA'), policyLink(), t('modalIntroB')]),

      el('div', { class: 'cc-cat' }, [
        el('div', { class: 'cc-cat-head' }, [
          el('span', { class: 'cc-cat-name', text: t('catTechName') }),
          el('span', { class: 'cc-always', text: t('catTechAlways') })
        ]),
        el('p', { class: 'cc-cat-desc', text: t('catTechDesc') })
      ]),

      el('div', { class: 'cc-cat' }, [
        el('div', { class: 'cc-cat-head' }, [
          el('label', { class: 'cc-cat-name', for: 'cc-terceros', text: t('catThirdName') }),
          el('span', { class: 'cc-switch' }, [toggle, el('span', { class: 'cc-switch-track', 'aria-hidden': 'true' })])
        ]),
        el('p', { class: 'cc-cat-desc', id: 'cc-terceros-desc', text: t('catThirdDesc') })
      ]),

      el('div', { class: 'cc-actions' }, [
        btn(t('btnRejectAll'), 'cc-btn', function () { save({ terceros: false }); }),
        btn(t('btnAcceptAll'), 'cc-btn', function () { save({ terceros: true }); }),
        btn(t('btnSave'), 'cc-btn cc-btn-ghost', function () { save({ terceros: toggle.checked }); })
      ])
    ]);

    overlayEl = el('div', { class: 'cc-overlay' }, [modal]);
    overlayEl.addEventListener('keydown', trapKeys);
    overlayEl.addEventListener('click', function (e) {
      // Pulsar fuera cierra el panel sin guardar; si aún no hay decisión, vuelve a verse el aviso
      if (e.target === overlayEl) closeSettings();
    });
    document.body.appendChild(overlayEl);
    if (bannerEl) bannerEl.hidden = true;
    toggle.focus();
  }

  function closeSettings() {
    if (!overlayEl) return;
    overlayEl.parentNode.removeChild(overlayEl);
    overlayEl = null;
    if (bannerEl) bannerEl.hidden = false;
    if (lastFocus && typeof lastFocus.focus === 'function' && document.contains(lastFocus)) lastFocus.focus();
  }

  function trapKeys(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeSettings(); return; }
    if (e.key !== 'Tab') return;
    var f = overlayEl.querySelectorAll('a[href], button, input');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- cambio de idioma en el selector de la web ---------- */
  function onLanguageChange(e) {
    var fromEvent = e && e.detail ? pick(e.detail.lang || e.detail.language || e.detail) : '';
    var next = fromEvent || currentLang();
    if (next === lang) { applyTranslations(); return; }
    lang = next;
    applyTranslations();
    if (bannerEl) { hideBanner(); showBanner(); }
    if (overlayEl) {
      var keep = overlayEl.querySelector('#cc-terceros');
      var checked = keep ? keep.checked : undefined;
      closeSettings();
      openSettings(checked);
    }
    document.dispatchEvent(new CustomEvent('cookieconsent:lang', { detail: { lang: lang } }));
  }
  document.addEventListener('i18n:change', function (e) {
    // Se espera un instante para que el selector termine de cambiar el idioma
    setTimeout(function () { onLanguageChange(e); }, 0);
  });

  /* ---------- inicio ---------- */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target.closest('[data-cookie-settings]') : null;
    if (target) { e.preventDefault(); openSettings(); }
  });

  state = load();

  window.CookieConsent = {
    has: has,
    open: function () { openSettings(); },
    decided: function () { return state !== null; },
    t: t,
    lang: function () { return lang; }
  };

  function init() {
    lang = currentLang();
    applyTranslations();
    if (!state) showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
