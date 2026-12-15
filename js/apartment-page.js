/* ==========================================================================
   Apartamentos Loremar — Dedicated Apartment Detail Page Controller
   Powers loremar-1.html, loremar-2.html & loremar-3.html
   Zero-dependency vanilla ES6+ (IIFE, safe for http:// and file://)
   ========================================================================== */
(function (global, doc) {
  "use strict";

  var DATA = global.LOREMAR_DATA;
  var V2 = global.LOREMAR_V2;
  if (!DATA) {
    return;
  }

  var CONTACT = DATA.CONTACT;
  var SEASON = DATA.SEASON;
  var RATES = DATA.RATES;
  var PRICING_RULES = DATA.PRICING_RULES;
  var APTS = DATA.APTS;
  var SIZE = DATA.SIZE;
  var COPY = DATA.COPY;
  var V2_COPY = (V2 && V2.COPY) || {};
  var SUPPORTED_LANGS = DATA.SUPPORTED_LANGS || ["en", "de", "es"];
  var DEFAULT_LANG = DATA.DEFAULT_LANG || "en";

  /* Apartment-page specific trilingual UI strings */
  var PAGE_UI = {
    en: {
      home: "Home",
      guide: "Guide",
      metaTitle: "{name} ({m2} m², {lic}) — Holiday Apartment in Portocolom | Apartamentos Loremar",
      metaDesc: "{name} in Portocolom, Mallorca: renovated {m2} m² first-floor holiday apartment 50 m from Cala Marçal beach. 2 bedrooms, balconies, fibre Wi-Fi, from {from}/night. Licence {lic}.",
      facts: {
        area: "Living area",
        floor: "Floor",
        bedrooms: "Bedrooms",
        bedroomsVal: "2 (1.80 m double + 2 singles)",
        bathrooms: "Bathroom",
        bathroomsVal: "1 modern shower room",
        balconies: "Balconies",
        balconiesVal: "{n} private balconies",
        guests: "Occupancy",
        guestsVal: "Up to 4 guests · kids <14 free",
        beach: "Cala Marçal beach",
        beachVal: "50 m (1 min walk)",
        rates: "Direct rate (2 guests)",
        license: "Tourist licence"
      },
      seasonsHeading: "Seasonal nightly rates for {name} (2 guests)",
      editorialHeading: "About {name}",
      flexible: "Flexible",
      tbd: "TBD",
      mailSubject: "Availability enquiry — {name} · Apartamentos Loremar",
      decAdults: "Decrease adults",
      incAdults: "Increase adults",
      decChildren: "Decrease children",
      incChildren: "Increase children",
      viewPhoto: "View photo"
    },
    es: {
      home: "Inicio",
      guide: "Guía",
      metaTitle: "{name} ({m2} m², {lic}) — Apartamento vacacional en Portocolom | Apartamentos Loremar",
      metaDesc: "{name} en Portocolom, Mallorca: apartamento vacacional renovado de {m2} m² en primera planta a 50 m de Cala Marçal. 2 dormitorios, balcones, fibra óptica, desde {from}/noche. Licencia {lic}.",
      facts: {
        area: "Superficie",
        floor: "Planta",
        bedrooms: "Dormitorios",
        bedroomsVal: "2 (cama doble 1,80 m + 2 individuales)",
        bathrooms: "Baño",
        bathroomsVal: "1 baño moderno con ducha",
        balconies: "Balcones",
        balconiesVal: "{n} balcones privados",
        guests: "Capacidad",
        guestsVal: "Hasta 4 personas · niños <14 gratis",
        beach: "Playa de Cala Marçal",
        beachVal: "50 m (1 min a pie)",
        rates: "Tarifa directa (2 pers.)",
        license: "Licencia turística"
      },
      seasonsHeading: "Tarifas por temporada para {name} (2 huéspedes)",
      editorialHeading: "Sobre {name}",
      flexible: "Flexible",
      tbd: "por confirmar",
      mailSubject: "Consulta de disponibilidad — {name} · Apartamentos Loremar",
      decAdults: "Reducir adultos",
      incAdults: "Añadir adulto",
      decChildren: "Reducir niños",
      incChildren: "Añadir niño",
      viewPhoto: "Ver foto"
    },
    de: {
      home: "Startseite",
      guide: "Guide",
      metaTitle: "{name} ({m2} m², {lic}) — Ferienwohnung in Portocolom | Apartamentos Loremar",
      metaDesc: "{name} in Portocolom, Mallorca: renovierte {m2} m² Ferienwohnung im 1. Stock, 50 m zur Cala Marçal. 2 Schlafzimmer, Balkone, Glasfaser-WLAN, ab {from}/Nacht. Lizenz {lic}.",
      facts: {
        area: "Wohnfläche",
        floor: "Etage",
        bedrooms: "Schlafzimmer",
        bedroomsVal: "2 (1,80-m-Doppelbett + 2 Einzelbetten)",
        bathrooms: "Bad",
        bathroomsVal: "1 modernes Duschbad",
        balconies: "Balkone",
        balconiesVal: "{n} private Balkone",
        guests: "Belegung",
        guestsVal: "Bis 4 Gäste · Kinder <14 gratis",
        beach: "Strand Cala Marçal",
        beachVal: "50 m (1 Min. zu Fuß)",
        rates: "Direktpreis (2 Gäste)",
        license: "Touristenlizenz"
      },
      seasonsHeading: "Saisonpreise für {name} (2 Gäste)",
      editorialHeading: "Über {name}",
      flexible: "Flexibel",
      tbd: "noch offen",
      mailSubject: "Verfügbarkeitsanfrage — {name} · Apartamentos Loremar",
      decAdults: "Erwachsene verringern",
      incAdults: "Erwachsene erhöhen",
      decChildren: "Kinder verringern",
      incChildren: "Kinder erhöhen",
      viewPhoto: "Foto ansehen"
    }
  };

  /* Application State */
  var state = {
    aptId: 1,
    lang: DEFAULT_LANG,
    adults: 2,
    children: 0,
    lightbox: {
      open: false,
      index: 0,
      lastFocus: null
    },
    drawerOpen: false,
    copyTimer: null,
    shareTimer: null
  };

  var dom = {};

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */

  function getCopy() {
    return COPY[state.lang] || COPY[DEFAULT_LANG];
  }

  function getV2Copy() {
    return V2_COPY[state.lang] || V2_COPY[DEFAULT_LANG] || {};
  }

  function getPageUI() {
    return PAGE_UI[state.lang] || PAGE_UI[DEFAULT_LANG];
  }

  function getAptByNumber(num) {
    var n = Number(num);
    for (var i = 0; i < APTS.length; i++) {
      if (APTS[i].n === n) return APTS[i];
    }
    return APTS[0];
  }

  function getCurrentApt() {
    return getAptByNumber(state.aptId);
  }

  function resolvePath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function interpolate(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] != null ? String(vars[key]) : "";
    });
  }

  function el(tag, attrs, children) {
    var node = doc.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") {
          node.className = v;
        } else if (k === "text") {
          node.textContent = v;
        } else if (k === "style") {
          node.setAttribute("style", v);
        } else if (k === "dataset") {
          var dKeys = Object.keys(v);
          for (var j = 0; j < dKeys.length; j++) {
            node.dataset[dKeys[j]] = String(v[dKeys[j]]);
          }
        } else {
          node.setAttribute(k, v === true ? "" : String(v));
        }
      }
    }
    if (children) {
      if (!Array.isArray(children)) children = [children];
      for (var c = 0; c < children.length; c++) {
        var child = children[c];
        if (child == null) continue;
        if (typeof child === "string") {
          node.appendChild(doc.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      }
    }
    return node;
  }

  function formatEUR(amount, lang) {
    var l = lang || state.lang;
    var locale = (COPY[l] && COPY[l].currencyLocale) || "en-IE";
    var numStr;
    try {
      numStr = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.round(amount));
    } catch (_) {
      numStr = String(Math.round(amount));
    }
    return l === "en" ? "€" + numStr : numStr + " €";
  }

  function toISODate(date) {
    var y = date.getUTCFullYear();
    var m = String(date.getUTCMonth() + 1).padStart(2, "0");
    var d = String(date.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function todayISO() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseISODate(str) {
    if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
    var parts = str.split("-").map(Number);
    var dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    if (
      dt.getUTCFullYear() !== parts[0] ||
      dt.getUTCMonth() !== parts[1] - 1 ||
      dt.getUTCDate() !== parts[2]
    ) {
      return null;
    }
    return dt;
  }

  function addDaysUTC(date, days) {
    return new Date(date.getTime() + days * 86400000);
  }

  function formatReadableDate(date, locale) {
    try {
      return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      }).format(date);
    } catch (_) {
      return toISODate(date);
    }
  }

  function getGalleryOrder(apt) {
    /* Place cover photo first in the editorial 10-photo mosaic while preserving exact apt.imgs indices */
    var coverIdx = 0;
    for (var i = 0; i < apt.imgs.length; i++) {
      if (apt.imgs[i][0] === apt.coverImg) {
        coverIdx = i;
        break;
      }
    }
    var order = [coverIdx];
    for (var j = 0; j < apt.imgs.length; j++) {
      if (j !== coverIdx) order.push(j);
    }
    return order;
  }

  /* --------------------------------------------------------------------------
     Language Detection, Persistence & Internal Link Preservation
     -------------------------------------------------------------------------- */

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    var code = raw.trim().toLowerCase().slice(0, 2);
    return SUPPORTED_LANGS.indexOf(code) !== -1 ? code : null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(global.location.search);
      var fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (_) {
      /* ignore */
    }

    try {
      var fromStorage = normalizeLang(global.localStorage.getItem("loremar_lang"));
      if (fromStorage) return fromStorage;
    } catch (_) {
      /* ignore */
    }

    var navLangs = [];
    if (Array.isArray(navigator.languages)) {
      navLangs = navLangs.concat(navigator.languages);
    }
    if (navigator.language) {
      navLangs.push(navigator.language);
    }
    for (var i = 0; i < navLangs.length; i++) {
      var detected = normalizeLang(navLangs[i]);
      if (detected) return detected;
    }

    return DEFAULT_LANG;
  }

  function persistLang(lang, updateUrl) {
    try {
      global.localStorage.setItem("loremar_lang", lang);
    } catch (_) {
      /* ignore */
    }

    if (updateUrl && global.history && global.history.replaceState) {
      try {
        var url = new URL(global.location.href);
        url.searchParams.set("lang", lang);
        global.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (_) {
        /* ignore file:// edge cases */
      }
    }
  }

  function withLangParam(href, lang) {
    if (!href || href.charAt(0) === "#" || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) {
      return href;
    }
    var hashIdx = href.indexOf("#");
    var hash = hashIdx !== -1 ? href.slice(hashIdx) : "";
    var baseAndQuery = hashIdx !== -1 ? href.slice(0, hashIdx) : href;
    var qIdx = baseAndQuery.indexOf("?");
    var base = qIdx !== -1 ? baseAndQuery.slice(0, qIdx) : baseAndQuery;
    var query = qIdx !== -1 ? baseAndQuery.slice(qIdx + 1) : "";
    var params;
    try {
      params = new URLSearchParams(query);
      params.set("lang", lang);
      return base + "?" + params.toString() + hash;
    } catch (_) {
      return base + "?lang=" + encodeURIComponent(lang) + hash;
    }
  }

  function syncInternalLinks(lang) {
    var links = doc.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var raw = a.getAttribute("href");
      if (!raw || raw.charAt(0) === "#" || /^(https?:|mailto:|tel:|javascript:)/i.test(raw)) {
        continue;
      }
      if (/\.html(\?|#|$)/i.test(raw)) {
        a.setAttribute("href", withLangParam(raw, lang));
      }
    }
  }

  /* --------------------------------------------------------------------------
     Clipboard Helper (Modern API + Fallback)
     -------------------------------------------------------------------------- */

  function copyToClipboard(text, onSuccess) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    doc.body.appendChild(ta);
    ta.select();
    try {
      doc.execCommand("copy");
      onSuccess();
    } catch (_) {
      /* ignore */
    }
    doc.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
     Rendering: Document Metadata & Static i18n Bindings
     -------------------------------------------------------------------------- */

  function updateDocumentMeta(copy, ui, apt) {
    var info = copy.apartments.items[apt.n];
    var fromRate = formatEUR(RATES[apt.g][0]);
    var vars = {
      name: info.name,
      m2: apt.m2,
      lic: apt.lic,
      from: fromRate
    };
    var titleStr = interpolate(ui.metaTitle, vars);
    var descStr = interpolate(ui.metaDesc, vars);

    doc.documentElement.lang = copy.langCode;
    doc.title = titleStr;

    var descMeta = doc.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", descStr);

    var ogLocale = doc.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", copy.meta.ogLocale);

    var ogTitle = doc.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", titleStr);

    var ogDesc = doc.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", descStr);
  }

  function updateLangButtons() {
    var btns = doc.querySelectorAll(".lang-switch button[data-lang]");
    for (var i = 0; i < btns.length; i++) {
      var isCurrent = btns[i].dataset.lang === state.lang;
      btns[i].setAttribute("aria-pressed", isCurrent ? "true" : "false");
    }
  }

  function renderTextBindings(copy, v2Copy, ui) {
    var dataNodes = doc.querySelectorAll("[data-i18n]");
    for (var i = 0; i < dataNodes.length; i++) {
      var val = resolvePath(copy, dataNodes[i].dataset.i18n);
      if (typeof val === "string") {
        dataNodes[i].textContent = val;
      }
    }

    var v2Nodes = doc.querySelectorAll("[data-v2-i18n]");
    for (var j = 0; j < v2Nodes.length; j++) {
      var v2Val = resolvePath(v2Copy, v2Nodes[j].dataset.v2I18n);
      if (typeof v2Val === "string") {
        v2Nodes[j].textContent = v2Val;
      }
    }

    var uiNodes = doc.querySelectorAll("[data-page-i18n]");
    for (var k = 0; k < uiNodes.length; k++) {
      var uiVal = resolvePath(ui, uiNodes[k].dataset.pageI18n);
      if (typeof uiVal === "string") {
        uiNodes[k].textContent = uiVal;
      }
    }

    if (dom.menuBtn) {
      dom.menuBtn.setAttribute(
        "aria-label",
        state.drawerOpen ? copy.nav.menuClose : copy.nav.menuOpen
      );
    }
    if (dom.drawerClose) {
      dom.drawerClose.setAttribute("aria-label", copy.nav.menuClose);
    }

    if (dom.estName) dom.estName.placeholder = copy.pricing.estimator.namePlaceholder;
    if (dom.estNotes) dom.estNotes.placeholder = copy.pricing.estimator.notesPlaceholder;

    var decA = doc.getElementById("step-adults-minus");
    var incA = doc.getElementById("step-adults-plus");
    var decC = doc.getElementById("step-children-minus");
    var incC = doc.getElementById("step-children-plus");
    if (decA) decA.setAttribute("aria-label", ui.decAdults);
    if (incA) incA.setAttribute("aria-label", ui.incAdults);
    if (decC) decC.setAttribute("aria-label", ui.decChildren);
    if (incC) incC.setAttribute("aria-label", ui.incChildren);

    if (dom.lbClose) dom.lbClose.setAttribute("aria-label", copy.apartments.labels.close);
    if (dom.lbPrev) dom.lbPrev.setAttribute("aria-label", copy.apartments.labels.prev);
    if (dom.lbNext) dom.lbNext.setAttribute("aria-label", copy.apartments.labels.next);
  }

  /* --------------------------------------------------------------------------
     Rendering: Hero, Gallery, Editorial Copy, Facts Sidebar & Siblings
     -------------------------------------------------------------------------- */

  function renderApartmentHero(copy, v2Copy, apt) {
    var info = copy.apartments.items[apt.n];
    var labels = copy.apartments.labels;
    var lowRate = RATES[apt.g][0];

    if (dom.aptTitle) dom.aptTitle.textContent = info.name;
    if (dom.aptTagline) dom.aptTagline.textContent = info.tagline;
    if (dom.breadcrumbCurrent) dom.breadcrumbCurrent.textContent = info.name;

    if (dom.aptLicense) {
      dom.aptLicense.textContent = apt.lic;
      if (v2Copy.aptPage && v2Copy.aptPage.licenseLabel) {
        dom.aptLicense.setAttribute("title", v2Copy.aptPage.licenseLabel + ": " + apt.lic);
      }
    }

    if (dom.aptPriceFrom) dom.aptPriceFrom.textContent = labels.from;
    if (dom.aptPriceVal) dom.aptPriceVal.textContent = formatEUR(lowRate);
    if (dom.aptPriceUnit) dom.aptPriceUnit.textContent = labels.night;

    if (dom.shareBtn && v2Copy.aptPage) {
      dom.shareBtn.textContent = v2Copy.aptPage.shareBtn;
    }

    if (dom.galleryCount) {
      dom.galleryCount.textContent = apt.imgs.length + " " + labels.photos;
    }
  }

  function renderGalleryGrid(copy, ui, apt) {
    if (!dom.galleryGrid) return;
    var info = copy.apartments.items[apt.n];
    var roomLabels = copy.apartments.roomLabels;
    var order = getGalleryOrder(apt);

    dom.galleryGrid.textContent = "";
    for (var pos = 0; pos < order.length; pos++) {
      var imgIdx = order[pos];
      var pair = apt.imgs[imgIdx];
      var fileKey = pair[0];
      var roomKey = pair[1];
      var dim = SIZE[fileKey] || [1200, 675];
      var roomLabel = roomLabels[roomKey] || "";

      var imgAttrs = {
        src: "img/" + fileKey + ".webp",
        alt: info.name + " — " + roomLabel,
        width: dim[0],
        height: dim[1],
        decoding: "async"
      };
      if (pos === 0) {
        imgAttrs.fetchpriority = "high";
      } else {
        imgAttrs.loading = "lazy";
      }

      var btn = el(
        "button",
        {
          type: "button",
          class: "apt-detail-photo",
          "aria-label": ui.viewPhoto + ": " + info.name + " — " + roomLabel,
          dataset: { openLightbox: apt.n, photoIndex: imgIdx }
        },
        [
          el("img", imgAttrs),
          el("span", { class: "apt-detail-photo__label", text: roomLabel })
        ]
      );
      dom.galleryGrid.appendChild(btn);
    }
  }

  function renderEditorialAndFacts(copy, ui, apt) {
    var info = copy.apartments.items[apt.n];
    var labels = copy.apartments.labels;
    var lowRate = RATES[apt.g][0];
    var highRate = RATES[apt.g][3];

    if (dom.editorialHeading) {
      dom.editorialHeading.textContent = interpolate(ui.editorialHeading, { name: info.name });
    }
    if (dom.aptDesc) dom.aptDesc.textContent = info.desc;
    if (dom.aptFloorIntro) dom.aptFloorIntro.textContent = copy.apartments.intro;
    if (dom.aptHouseBody) dom.aptHouseBody.textContent = copy.house.body;

    /* Per-apartment seasonal rate cards/rows */
    if (dom.seasonsHeading) {
      dom.seasonsHeading.textContent = interpolate(ui.seasonsHeading, { name: info.name });
    }
    if (dom.seasonsList) {
      dom.seasonsList.textContent = "";
      var seasons = copy.pricing.seasons;
      for (var s = 0; s < seasons.length; s++) {
        var sc = seasons[s];
        var nightly = RATES[apt.g][s];
        dom.seasonsList.appendChild(
          el("div", { class: "apt-facts-list__row" }, [
            el("dt", { text: sc.name + " (" + sc.months + ")" }),
            el("dd", { text: formatEUR(nightly) + " " + labels.night })
          ])
        );
      }
    }

    /* Facts sidebar <dl class="apt-facts-list"> */
    if (dom.factsList) {
      var f = ui.facts;
      var rows = [
        [f.area, apt.m2 + " " + labels.m2],
        [f.floor, labels.floor1],
        [f.bedrooms, f.bedroomsVal],
        [f.bathrooms, f.bathroomsVal],
        [f.balconies, interpolate(f.balconiesVal, { n: apt.balconies })],
        [f.guests, f.guestsVal],
        [f.beach, f.beachVal],
        [f.rates, formatEUR(lowRate) + " – " + formatEUR(highRate) + " " + labels.night],
        [f.license, apt.lic]
      ];
      dom.factsList.textContent = "";
      for (var r = 0; r < rows.length; r++) {
        dom.factsList.appendChild(
          el("div", { class: "apt-facts-list__row" }, [
            el("dt", { text: rows[r][0] }),
            el("dd", { text: rows[r][1] })
          ])
        );
      }
    }

    /* 6 House Amenities */
    if (dom.amenitiesList) {
      dom.amenitiesList.textContent = "";
      var amenities = copy.house.amenities;
      for (var a = 0; a < amenities.length; a++) {
        dom.amenitiesList.appendChild(
          el("li", null, [
            el("strong", { text: amenities[a].title + " — " }),
            amenities[a].desc
          ])
        );
      }
    }
  }

  function renderSiblingApartments(copy, v2Copy, apt) {
    if (!dom.siblingApts) return;
    var labels = copy.apartments.labels;
    var viewLabel = (v2Copy.aptPage && v2Copy.aptPage.viewDetails) || "Full apartment details";

    dom.siblingApts.textContent = "";
    for (var i = 0; i < APTS.length; i++) {
      var other = APTS[i];
      if (other.n === apt.n) continue;

      var info = copy.apartments.items[other.n];
      var dim = SIZE[other.coverImg] || [1200, 675];
      var fromPrice = formatEUR(RATES[other.g][0]);
      var href = withLangParam(other.id + ".html", state.lang);

      var card = el("a", { href: href, class: "sibling-card" }, [
        el("div", { class: "sibling-card__media" }, [
          el("img", {
            src: "img/" + other.coverImg + ".webp",
            alt: info.name + " — " + info.tagline,
            width: dim[0],
            height: dim[1],
            loading: "lazy",
            decoding: "async"
          })
        ]),
        el("div", { class: "sibling-card__body" }, [
          el("div", null, [
            el("div", { class: "sibling-card__meta" }, [
              el("span", { class: "license-code", text: other.lic }),
              el("span", { class: "badge", text: other.m2 + " " + labels.m2 })
            ]),
            el("h3", { text: info.name }),
            el("p", { text: info.tagline })
          ]),
          el("div", { class: "sibling-card__foot" }, [
            el("span", {
              class: "sibling-card__price",
              text: labels.from + " " + fromPrice + " " + labels.night
            }),
            el("span", { class: "sibling-card__link", text: viewLabel + " →" })
          ])
        ])
      ]);

      dom.siblingApts.appendChild(card);
    }
  }

  function renderPolicyNotes(copy) {
    if (!dom.policyNotes) return;
    dom.policyNotes.textContent = "";
    for (var i = 0; i < copy.pricing.policies.length; i++) {
      var pol = copy.pricing.policies[i];
      dom.policyNotes.appendChild(
        el("li", null, [el("strong", { text: pol.lead }), " " + pol.text])
      );
    }
  }

  function renderApartmentSelect(copy) {
    if (!dom.estApt) return;
    var prevVal = dom.estApt.value || String(state.aptId);
    dom.estApt.textContent = "";
    dom.estApt.appendChild(el("option", { value: "any", text: copy.pricing.estimator.anyApartment }));
    for (var i = 0; i < APTS.length; i++) {
      var a = APTS[i];
      var item = copy.apartments.items[a.n];
      var label = item.name + " — " + a.m2 + " " + copy.apartments.labels.m2 + " (" + a.lic + ")";
      dom.estApt.appendChild(el("option", { value: String(a.n), text: label }));
    }
    dom.estApt.value = prevVal;
  }

  /* --------------------------------------------------------------------------
     Live Stay Estimator (Multi-Season + Extra Adult + Balearic Ecotasa)
     -------------------------------------------------------------------------- */

  function calculateNightlyBase(inDate, nights) {
    var base0 = 0;
    var base1 = 0;
    for (var k = 0; k < nights; k++) {
      var cur = addDaysUTC(inDate, k);
      var seasonIdx = SEASON[cur.getUTCMonth()];
      base0 += RATES[0][seasonIdx];
      base1 += RATES[1][seasonIdx];
    }
    return { base0: base0, base1: base1 };
  }

  function calculateEcotasa(adults, nights) {
    var rules = PRICING_RULES.ecotasa;
    var first = Math.min(nights, rules.firstNights);
    var after = Math.max(0, nights - rules.firstNights);
    return adults * (first * rules.rateFirst + after * rules.rateAfter);
  }

  function updateStepperUI() {
    if (dom.adultsVal) dom.adultsVal.textContent = String(state.adults);
    if (dom.childrenVal) dom.childrenVal.textContent = String(state.children);

    var decA = doc.getElementById("step-adults-minus");
    var incA = doc.getElementById("step-adults-plus");
    var decC = doc.getElementById("step-children-minus");
    var incC = doc.getElementById("step-children-plus");
    if (decA) decA.disabled = state.adults <= 1;
    if (incA) incA.disabled = state.adults >= 6;
    if (decC) decC.disabled = state.children <= 0;
    if (incC) incC.disabled = state.children >= 5;
  }

  function updateEstimator() {
    var copy = getCopy();
    var estCopy = copy.pricing.estimator;
    var ui = getPageUI();

    updateStepperUI();

    var inStr = dom.estIn ? dom.estIn.value : "";
    var outStr = dom.estOut ? dom.estOut.value : "";
    var aptVal = dom.estApt ? dom.estApt.value : String(state.aptId);
    var guestName = dom.estName ? dom.estName.value.trim() : "";
    var notes = dom.estNotes ? dom.estNotes.value.trim() : "";

    var inDate = parseISODate(inStr);
    var outDate = parseISODate(outStr);
    var totalGuests = state.adults + state.children;
    var tooMany = totalGuests > PRICING_RULES.maxGuests;

    var nights = 0;
    var datesValid = false;
    var badDates = false;

    if (inDate && outDate) {
      nights = Math.round((outDate.getTime() - inDate.getTime()) / 86400000);
      if (nights > 0) {
        datesValid = true;
      } else {
        badDates = true;
      }
    }

    if (dom.pbRows) {
      dom.pbRows.textContent = "";
      dom.pbRows.hidden = true;
    }
    if (dom.pbWarn) {
      dom.pbWarn.textContent = "";
      dom.pbWarn.hidden = true;
    }

    var estimateSummaryForMsg = "";
    var nightsLabel = ui.tbd;

    if (badDates) {
      if (dom.pbTotal) dom.pbTotal.textContent = "—";
      if (dom.pbSub) dom.pbSub.textContent = estCopy.pickDates;
      if (dom.pbWarn) {
        dom.pbWarn.textContent = estCopy.badDates;
        dom.pbWarn.hidden = false;
      }
    } else if (tooMany) {
      if (dom.pbTotal) dom.pbTotal.textContent = "—";
      if (datesValid) {
        nightsLabel = nights + " " + (nights === 1 ? estCopy.night1 : estCopy.nights);
        if (dom.pbSub) dom.pbSub.textContent = nightsLabel;
      } else if (dom.pbSub) {
        dom.pbSub.textContent = estCopy.pickDates;
      }
      if (dom.pbWarn) {
        dom.pbWarn.textContent = estCopy.tooMany;
        dom.pbWarn.hidden = false;
      }
    } else if (!datesValid) {
      if (dom.pbTotal) dom.pbTotal.textContent = "—";
      if (dom.pbSub) dom.pbSub.textContent = estCopy.pickDates;
    } else {
      nightsLabel = nights + " " + (nights === 1 ? estCopy.night1 : estCopy.nights);
      var bases = calculateNightlyBase(inDate, nights);
      var extraAdults = Math.max(0, state.adults - PRICING_RULES.baseGuests);
      var extraFee = extraAdults * PRICING_RULES.extraAdultRate * nights;
      var ecotasa = calculateEcotasa(state.adults, nights);

      var totalText;
      var baseRowVal;
      if (aptVal === "any") {
        totalText = formatEUR(bases.base0 + extraFee) + " – " + formatEUR(bases.base1 + extraFee);
        baseRowVal = formatEUR(bases.base0) + " – " + formatEUR(bases.base1);
      } else if (aptVal === "3") {
        totalText = formatEUR(bases.base1 + extraFee);
        baseRowVal = formatEUR(bases.base1);
      } else {
        totalText = formatEUR(bases.base0 + extraFee);
        baseRowVal = formatEUR(bases.base0);
      }

      estimateSummaryForMsg = totalText;

      if (dom.pbTotal) dom.pbTotal.textContent = totalText;
      if (dom.pbSub) dom.pbSub.textContent = nightsLabel + " · " + estCopy.taxNote;

      if (dom.pbRows) {
        dom.pbRows.appendChild(
          el("li", null, [
            el("span", { text: estCopy.baseStay + " (" + nightsLabel + ")" }),
            el("strong", { text: baseRowVal })
          ])
        );
        if (extraFee > 0) {
          dom.pbRows.appendChild(
            el("li", null, [
              el("span", {
                text:
                  estCopy.extraAdultsLabel +
                  " (+" +
                  extraAdults +
                  " × " +
                  formatEUR(PRICING_RULES.extraAdultRate) +
                  ")"
              }),
              el("strong", { text: "+" + formatEUR(extraFee) })
            ])
          );
        }
        dom.pbRows.appendChild(
          el("li", null, [
            el("span", { text: estCopy.ecotasaLabel }),
            el("strong", { text: formatEUR(ecotasa) })
          ])
        );
        dom.pbRows.hidden = false;
      }
    }

    var aptNameForMsg;
    if (aptVal === "any") {
      aptNameForMsg = estCopy.anyApartmentShort;
    } else {
      var chosenInfo = copy.apartments.items[Number(aptVal)];
      aptNameForMsg = chosenInfo ? chosenInfo.name : estCopy.anyApartmentShort;
    }

    var msg = estCopy.buildMessage({
      apt: aptNameForMsg,
      i: inDate ? formatReadableDate(inDate, copy.locale) : ui.flexible,
      o: outDate ? formatReadableDate(outDate, copy.locale) : ui.flexible,
      n: nightsLabel,
      a: state.adults,
      c: state.children,
      est: estimateSummaryForMsg,
      m: notes,
      name: guestName
    });

    if (dom.inquiryPreview) {
      dom.inquiryPreview.textContent = msg;
    }
    if (dom.btnWa) {
      dom.btnWa.href = CONTACT.whatsappUrl + "?text=" + encodeURIComponent(msg);
    }
    if (dom.btnMail) {
      var mailSubject = interpolate(ui.mailSubject, { name: aptNameForMsg });
      dom.btnMail.href =
        "mailto:" +
        CONTACT.email +
        "?subject=" +
        encodeURIComponent(mailSubject) +
        "&body=" +
        encodeURIComponent(msg);
    }
  }

  function handleArrivalChange() {
    if (!dom.estIn || !dom.estOut) return;
    var inDate = parseISODate(dom.estIn.value);
    if (!inDate) return;

    dom.estOut.min = toISODate(addDaysUTC(inDate, 1));
    var outDate = parseISODate(dom.estOut.value);
    if (!outDate || outDate.getTime() <= inDate.getTime()) {
      dom.estOut.value = toISODate(addDaysUTC(inDate, 7));
    }
  }

  /* --------------------------------------------------------------------------
     Fullscreen Lightbox Gallery Modal
     -------------------------------------------------------------------------- */

  function renderLightboxSlide() {
    var copy = getCopy();
    var apt = getCurrentApt();
    var total = apt.imgs.length;
    var idx = ((state.lightbox.index % total) + total) % total;
    state.lightbox.index = idx;

    var photo = apt.imgs[idx];
    var dim = SIZE[photo[0]] || [1200, 675];
    var aptName = copy.apartments.items[apt.n].name;
    var roomLabel = copy.apartments.roomLabels[photo[1]] || "";

    if (dom.lbTitle) dom.lbTitle.textContent = aptName + " · " + apt.lic;
    if (dom.lbCounter) {
      dom.lbCounter.textContent = (idx + 1) + " " + copy.apartments.labels.photoOf + " " + total;
    }
    if (dom.lbImg) {
      dom.lbImg.src = "img/" + photo[0] + ".webp";
      dom.lbImg.alt = aptName + " — " + roomLabel;
      dom.lbImg.width = dim[0];
      dom.lbImg.height = dim[1];
    }
    if (dom.lbCaption) {
      dom.lbCaption.textContent = roomLabel;
    }

    var nextPair = apt.imgs[(idx + 1) % total];
    var prevPair = apt.imgs[(idx - 1 + total) % total];
    if (nextPair) {
      var p1 = new Image();
      p1.src = "img/" + nextPair[0] + ".webp";
    }
    if (prevPair) {
      var p2 = new Image();
      p2.src = "img/" + prevPair[0] + ".webp";
    }

    if (dom.lbThumbs) {
      var thumbBtns = dom.lbThumbs.querySelectorAll("button");
      for (var i = 0; i < thumbBtns.length; i++) {
        var active = i === idx;
        thumbBtns[i].classList.toggle("is-active", active);
        if (active) {
          thumbBtns[i].setAttribute("aria-current", "true");
          if (typeof thumbBtns[i].scrollIntoView === "function") {
            thumbBtns[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
        } else {
          thumbBtns[i].removeAttribute("aria-current");
        }
      }
    }
  }

  function buildLightboxThumbs() {
    if (!dom.lbThumbs) return;
    var copy = getCopy();
    var apt = getCurrentApt();
    var aptName = copy.apartments.items[apt.n].name;

    dom.lbThumbs.textContent = "";
    for (var i = 0; i < apt.imgs.length; i++) {
      var pair = apt.imgs[i];
      var rLabel = copy.apartments.roomLabels[pair[1]] || "";
      dom.lbThumbs.appendChild(
        el(
          "button",
          {
            type: "button",
            "aria-label": aptName + " — " + rLabel + " (" + (i + 1) + ")",
            dataset: { lbIndex: i }
          },
          [
            el("img", {
              src: "img/" + pair[0] + ".webp",
              alt: "",
              loading: "lazy",
              decoding: "async"
            })
          ]
        )
      );
    }
  }

  function openLightbox(photoIndex, triggerEl) {
    state.lightbox.index = Number(photoIndex) || 0;
    state.lightbox.open = true;
    state.lightbox.lastFocus = triggerEl || doc.activeElement;

    buildLightboxThumbs();
    renderLightboxSlide();

    if (dom.lightbox) {
      dom.lightbox.classList.add("is-open");
      dom.lightbox.setAttribute("aria-hidden", "false");
    }
    doc.body.style.overflow = "hidden";
    if (dom.lbClose) dom.lbClose.focus();
  }

  function closeLightbox() {
    if (!state.lightbox.open) return;
    state.lightbox.open = false;
    if (dom.lightbox) {
      dom.lightbox.classList.remove("is-open");
      dom.lightbox.setAttribute("aria-hidden", "true");
    }
    if (!state.drawerOpen) {
      doc.body.style.overflow = "";
    }
    if (state.lightbox.lastFocus && typeof state.lightbox.lastFocus.focus === "function") {
      state.lightbox.lastFocus.focus();
    }
    state.lightbox.lastFocus = null;
  }

  function stepLightbox(delta) {
    if (!state.lightbox.open) return;
    state.lightbox.index += delta;
    renderLightboxSlide();
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer
     -------------------------------------------------------------------------- */

  function setDrawerOpen(open, restoreFocus) {
    state.drawerOpen = open;
    var copy = getCopy();

    if (dom.mobileDrawer) {
      dom.mobileDrawer.classList.toggle("is-open", open);
      dom.mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    }
    if (dom.menuBtn) {
      dom.menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      dom.menuBtn.setAttribute("aria-label", open ? copy.nav.menuClose : copy.nav.menuOpen);
    }

    if (open) {
      doc.body.style.overflow = "hidden";
      if (dom.drawerClose) dom.drawerClose.focus();
    } else {
      if (!state.lightbox.open) {
        doc.body.style.overflow = "";
      }
      if (restoreFocus && dom.menuBtn) {
        dom.menuBtn.focus();
      }
    }
  }

  /* --------------------------------------------------------------------------
     Master Language Switch Routine
     -------------------------------------------------------------------------- */

  function applyLanguage(lang, updateUrl) {
    var normalized = normalizeLang(lang) || DEFAULT_LANG;
    state.lang = normalized;
    persistLang(normalized, updateUrl);

    var copy = getCopy();
    var v2Copy = getV2Copy();
    var ui = getPageUI();
    var apt = getCurrentApt();

    updateDocumentMeta(copy, ui, apt);
    updateLangButtons();
    renderTextBindings(copy, v2Copy, ui);
    renderApartmentHero(copy, v2Copy, apt);
    renderGalleryGrid(copy, ui, apt);
    renderEditorialAndFacts(copy, ui, apt);
    renderApartmentSelect(copy);
    renderPolicyNotes(copy);
    renderSiblingApartments(copy, v2Copy, apt);
    syncInternalLinks(normalized);
    updateEstimator();

    if (state.lightbox.open) {
      buildLightboxThumbs();
      renderLightboxSlide();
    }
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */

  function bindEvents() {
    doc.addEventListener("click", function (e) {
      var langBtn = e.target.closest(".lang-switch button[data-lang]");
      if (langBtn) {
        var nextLang = langBtn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, true);
        }
        return;
      }

      var lbTrigger = e.target.closest("[data-open-lightbox]");
      if (lbTrigger) {
        openLightbox(lbTrigger.dataset.photoIndex, lbTrigger);
        return;
      }

      var lbThumb = e.target.closest("#lightbox-thumbs button[data-lb-index]");
      if (lbThumb) {
        state.lightbox.index = Number(lbThumb.dataset.lbIndex) || 0;
        renderLightboxSlide();
        return;
      }

      var stepBtn = e.target.closest(".stepper-btn[data-step]");
      if (stepBtn) {
        var field = stepBtn.dataset.step;
        var delta = Number(stepBtn.dataset.delta) || 0;
        if (field === "adults") {
          state.adults = Math.min(6, Math.max(1, state.adults + delta));
        } else if (field === "children") {
          state.children = Math.min(5, Math.max(0, state.children + delta));
        }
        updateEstimator();
        return;
      }

      if (state.drawerOpen && e.target.closest("[data-drawer-close]")) {
        setDrawerOpen(false, false);
        return;
      }
    });

    /* Share Link button */
    if (dom.shareBtn) {
      dom.shareBtn.addEventListener("click", function () {
        var v2Copy = getV2Copy();
        var copiedLabel = (v2Copy.aptPage && v2Copy.aptPage.shareCopied) || "Link copied";
        copyToClipboard(global.location.href, function () {
          if (!dom.shareBtn) return;
          dom.shareBtn.textContent = copiedLabel;
          if (state.shareTimer) clearTimeout(state.shareTimer);
          state.shareTimer = setTimeout(function () {
            var latestV2 = getV2Copy();
            if (dom.shareBtn) {
              dom.shareBtn.textContent = (latestV2.aptPage && latestV2.aptPage.shareBtn) || "Share link";
            }
          }, 2200);
        });
      });
    }

    /* Copy enquiry text button */
    if (dom.btnCopy) {
      dom.btnCopy.addEventListener("click", function () {
        var text = dom.inquiryPreview ? dom.inquiryPreview.textContent : "";
        var copy = getCopy();
        copyToClipboard(text, function () {
          if (!dom.btnCopy) return;
          dom.btnCopy.textContent = copy.pricing.estimator.copied;
          if (state.copyTimer) clearTimeout(state.copyTimer);
          state.copyTimer = setTimeout(function () {
            if (dom.btnCopy) {
              dom.btnCopy.textContent = getCopy().pricing.estimator.copy;
            }
          }, 2200);
        });
      });
    }

    /* Mobile drawer controls */
    if (dom.menuBtn) {
      dom.menuBtn.addEventListener("click", function () {
        setDrawerOpen(!state.drawerOpen, false);
      });
    }
    if (dom.drawerClose) {
      dom.drawerClose.addEventListener("click", function () {
        setDrawerOpen(false, true);
      });
    }
    if (dom.mobileDrawer) {
      dom.mobileDrawer.addEventListener("click", function (e) {
        if (e.target === dom.mobileDrawer) {
          setDrawerOpen(false, true);
        }
      });
    }

    /* Estimator inputs */
    if (dom.estIn) {
      dom.estIn.addEventListener("change", function () {
        handleArrivalChange();
        updateEstimator();
      });
    }
    if (dom.estOut) {
      dom.estOut.addEventListener("change", updateEstimator);
    }
    if (dom.estApt) {
      dom.estApt.addEventListener("change", updateEstimator);
    }
    if (dom.estName) dom.estName.addEventListener("input", updateEstimator);
    if (dom.estNotes) dom.estNotes.addEventListener("input", updateEstimator);

    /* Lightbox controls & backdrop */
    if (dom.lbClose) dom.lbClose.addEventListener("click", closeLightbox);
    if (dom.lbPrev) dom.lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (dom.lbNext) dom.lbNext.addEventListener("click", function () { stepLightbox(1); });

    if (dom.lightbox) {
      dom.lightbox.addEventListener("click", function (e) {
        if (e.target === dom.lightbox || e.target === dom.lbStage) {
          closeLightbox();
        }
      });
    }

    /* Touch swipe on Lightbox stage */
    if (dom.lbStage) {
      var touchStartX = 0;
      var touchStartY = 0;
      dom.lbStage.addEventListener(
        "touchstart",
        function (e) {
          if (e.changedTouches && e.changedTouches.length === 1) {
            touchStartX = e.changedTouches[0].clientX;
            touchStartY = e.changedTouches[0].clientY;
          }
        },
        { passive: true }
      );
      dom.lbStage.addEventListener(
        "touchend",
        function (e) {
          if (!state.lightbox.open || !e.changedTouches || !e.changedTouches.length) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          var dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    /* Keyboard shortcuts */
    doc.addEventListener("keydown", function (e) {
      if (state.lightbox.open) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepLightbox(1);
        }
        return;
      }

      if (state.drawerOpen && e.key === "Escape") {
        e.preventDefault();
        setDrawerOpen(false, true);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialization
     -------------------------------------------------------------------------- */

  function cacheDom() {
    dom.menuBtn = doc.getElementById("mobile-menu-btn");
    dom.mobileDrawer = doc.getElementById("mobile-drawer");
    dom.drawerClose = doc.getElementById("mobile-drawer-close");

    dom.breadcrumbCurrent = doc.getElementById("breadcrumb-current");
    dom.aptTitle = doc.getElementById("apt-title");
    dom.aptLicense = doc.getElementById("apt-license");
    dom.aptTagline = doc.getElementById("apt-tagline");
    dom.aptPriceFrom = doc.getElementById("apt-price-from");
    dom.aptPriceVal = doc.getElementById("apt-price-val");
    dom.aptPriceUnit = doc.getElementById("apt-price-unit");
    dom.shareBtn = doc.getElementById("share-apt-btn");

    dom.galleryCount = doc.getElementById("apt-gallery-count");
    dom.galleryGrid = doc.getElementById("apt-gallery-grid");

    dom.editorialHeading = doc.getElementById("apt-editorial-heading");
    dom.aptDesc = doc.getElementById("apt-desc");
    dom.aptFloorIntro = doc.getElementById("apt-floor-intro");
    dom.aptHouseBody = doc.getElementById("apt-house-body");
    dom.seasonsHeading = doc.getElementById("apt-seasons-heading");
    dom.seasonsList = doc.getElementById("apt-seasons-list");

    dom.factsList = doc.getElementById("apt-facts-list");
    dom.amenitiesList = doc.getElementById("apt-amenities-list");

    dom.estIn = doc.getElementById("est-in");
    dom.estOut = doc.getElementById("est-out");
    dom.adultsVal = doc.getElementById("est-adults-val");
    dom.childrenVal = doc.getElementById("est-children-val");
    dom.estApt = doc.getElementById("est-apt");
    dom.estName = doc.getElementById("est-name");
    dom.estNotes = doc.getElementById("est-notes");

    dom.pbTotal = doc.getElementById("pb-total");
    dom.pbSub = doc.getElementById("pb-sub");
    dom.pbRows = doc.getElementById("pb-rows");
    dom.pbWarn = doc.getElementById("pb-warn");
    dom.inquiryPreview = doc.getElementById("inquiry-preview");
    dom.btnWa = doc.getElementById("btn-wa");
    dom.btnMail = doc.getElementById("btn-mail");
    dom.btnCopy = doc.getElementById("btn-copy");
    dom.policyNotes = doc.getElementById("policy-notes");

    dom.siblingApts = doc.getElementById("sibling-apts");

    dom.lightbox = doc.getElementById("lightbox");
    dom.lbStage = doc.getElementById("lightbox-stage");
    dom.lbTitle = doc.getElementById("lightbox-title");
    dom.lbCounter = doc.getElementById("lightbox-counter");
    dom.lbImg = doc.getElementById("lightbox-img");
    dom.lbCaption = doc.getElementById("lightbox-caption");
    dom.lbThumbs = doc.getElementById("lightbox-thumbs");
    dom.lbClose = doc.getElementById("lightbox-close");
    dom.lbPrev = doc.getElementById("lightbox-prev");
    dom.lbNext = doc.getElementById("lightbox-next");
  }

  function init() {
    cacheDom();

    var rawAptId = Number(doc.body.dataset.aptId);
    state.aptId = rawAptId === 1 || rawAptId === 2 || rawAptId === 3 ? rawAptId : 1;

    var minDate = todayISO();
    if (dom.estIn) dom.estIn.min = minDate;
    if (dom.estOut) dom.estOut.min = minDate;

    /* Pre-select current apartment in the estimator */
    if (dom.estApt) {
      dom.estApt.value = String(state.aptId);
    }

    bindEvents();

    var initialLang = detectInitialLang();
    applyLanguage(initialLang, false);
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
