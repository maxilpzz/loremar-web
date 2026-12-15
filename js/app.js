/* ==========================================================================
   Apartamentos Loremar — Interactive Frontend Application
   Zero-dependency vanilla ES6+ (IIFE, safe for http:// and file://)
   ========================================================================== */
(function (global, doc) {
  "use strict";

  var DATA = global.LOREMAR_DATA;
  if (!DATA) {
    return;
  }

  var V2 = global.LOREMAR_V2 || null;

  var CONTACT = DATA.CONTACT;
  var SEASON = DATA.SEASON;
  var RATES = DATA.RATES;
  var PRICING_RULES = DATA.PRICING_RULES;
  var APTS = DATA.APTS;
  var SIZE = DATA.SIZE;
  var COPY = DATA.COPY;
  var SUPPORTED_LANGS = DATA.SUPPORTED_LANGS || ["en", "de", "es"];
  var DEFAULT_LANG = DATA.DEFAULT_LANG || "en";

  var LEAFLET_CSS_URL = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  var LEAFLET_JS_URL = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

  /* Curated thumbnail indices per apartment (diverse rooms: beds, kitchen, balcony) */
  var APT_THUMB_INDICES = {
    1: [1, 2, 6, 8],
    2: [3, 6, 8, 5],
    3: [2, 5, 6, 3]
  };

  /* Localized micro-strings for UI controls & flexible-date fallback */
  var UI_EXTRA = {
    en: {
      flexible: "Flexible",
      tbd: "TBD",
      guest1: "1 guest",
      guestsN: "{n} guests",
      mailSubject: "Availability enquiry — Apartamentos Loremar",
      decAdults: "Decrease adults",
      incAdults: "Increase adults",
      decChildren: "Decrease children",
      incChildren: "Increase children",
      mapAlt: "Illustrated coastal map of Portocolom showing Apartamentos Loremar, Cala Marçal, Cala Sa Nau, s'Arenal and the lighthouse",
      stillAlt: "Sunlit Mallorcan limestone balcony with fresh figs, olive branch, linen table and turquoise Mediterranean sea",
      viewDetails: "Full details",
      footerPagesTitle: "Apartments & Guide",
      mapOffline: "The interactive map could not be loaded right now. You can open Apartamentos Loremar directly in Google Maps:",
      mapCanvasAria: "Interactive map of Portocolom and Apartamentos Loremar"
    },
    es: {
      flexible: "Flexible",
      tbd: "por confirmar",
      guest1: "1 huésped",
      guestsN: "{n} huéspedes",
      mailSubject: "Consulta de disponibilidad — Apartamentos Loremar",
      decAdults: "Reducir adultos",
      incAdults: "Añadir adulto",
      decChildren: "Reducir niños",
      incChildren: "Añadir niño",
      mapAlt: "Mapa ilustrado de la costa de Portocolom con Apartamentos Loremar, Cala Marçal, Cala Sa Nau, s'Arenal y el faro",
      stillAlt: "Balcón mallorquín de piedra arenisca al sol con higos frescos, rama de olivo, mesa de lino y mar turquesa",
      viewDetails: "Ver ficha",
      footerPagesTitle: "Apartamentos y Guía",
      mapOffline: "No se pudo cargar el mapa interactivo en este momento. Puedes abrir Apartamentos Loremar directamente en Google Maps:",
      mapCanvasAria: "Mapa interactivo de Portocolom y Apartamentos Loremar"
    },
    de: {
      flexible: "Flexibel",
      tbd: "noch offen",
      guest1: "1 Gast",
      guestsN: "{n} Gäste",
      mailSubject: "Verfügbarkeitsanfrage — Apartamentos Loremar",
      decAdults: "Erwachsene verringern",
      incAdults: "Erwachsene erhöhen",
      decChildren: "Kinder verringern",
      incChildren: "Kinder erhöhen",
      mapAlt: "Illustrierte Küstenkarte von Portocolom mit Apartamentos Loremar, Cala Marçal, Cala Sa Nau, s'Arenal und Leuchtturm",
      stillAlt: "Sonniger mallorquinischer Sandsteinbalkon mit frischen Feigen, Olivenzweig, Leinentisch und türkisblauem Meer",
      viewDetails: "Details ansehen",
      footerPagesTitle: "Apartments & Guide",
      mapOffline: "Die interaktive Karte konnte gerade nicht geladen werden. Sie können Apartamentos Loremar direkt in Google Maps öffnen:",
      mapCanvasAria: "Interaktive Karte von Portocolom und Apartamentos Loremar"
    }
  };

  /* Application State */
  var state = {
    lang: DEFAULT_LANG,
    adults: 2,
    children: 0,
    activeTab: "beaches",
    aptPreviewIndex: {
      1: 0,
      2: 1,
      3: 0
    },
    lightbox: {
      open: false,
      aptNum: 1,
      index: 0,
      lastFocus: null
    },
    map: {
      mode: "illustrated",
      status: "idle",
      instance: null,
      markers: []
    },
    drawerOpen: false,
    heroVisible: true,
    askVisible: false,
    copyTimer: null
  };

  /* Cached DOM References (populated in init) */
  var dom = {};
  var revealObserver = null;

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */

  function getCopy() {
    return COPY[state.lang] || COPY[DEFAULT_LANG];
  }

  function getExtra() {
    return UI_EXTRA[state.lang] || UI_EXTRA[DEFAULT_LANG];
  }

  function getV2() {
    return V2 || global.LOREMAR_V2 || null;
  }

  function getV2Copy() {
    var v2 = getV2();
    if (!v2 || !v2.COPY) return null;
    return v2.COPY[state.lang] || v2.COPY[DEFAULT_LANG] || null;
  }

  function resolvePath(obj, path) {
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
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

  function getMonthShortNames(locale) {
    var names = [];
    for (var m = 0; m < 12; m++) {
      var d = new Date(Date.UTC(2026, m, 15));
      try {
        names.push(
          new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" })
            .format(d)
            .replace(/\.$/, "")
        );
      } catch (_) {
        names.push(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m]);
      }
    }
    return names;
  }

  function getAptByNumber(num) {
    var n = Number(num);
    for (var i = 0; i < APTS.length; i++) {
      if (APTS[i].n === n) return APTS[i];
    }
    return APTS[0];
  }

  function getCoverIndex(apt) {
    for (var i = 0; i < apt.imgs.length; i++) {
      if (apt.imgs[i][0] === apt.coverImg) return i;
    }
    return 0;
  }

  /* --------------------------------------------------------------------------
     Language Detection & URL/Storage Persistence
     -------------------------------------------------------------------------- */

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    var code = raw.trim().toLowerCase().slice(0, 2);
    return SUPPORTED_LANGS.indexOf(code) !== -1 ? code : null;
  }

  function detectInitialLang() {
    /* 1. ?lang= URL query parameter */
    try {
      var params = new URLSearchParams(global.location.search);
      var fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (_) {
      /* ignore */
    }

    /* 2. localStorage */
    try {
      var fromStorage = normalizeLang(global.localStorage.getItem("loremar_lang"));
      if (fromStorage) return fromStorage;
    } catch (_) {
      /* ignore */
    }

    /* 3. navigator.language / navigator.languages */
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

    /* 4. Default */
    return DEFAULT_LANG;
  }

  function persistLang(lang, updateUrl) {
    try {
      global.localStorage.setItem("loremar_lang", lang);
    } catch (_) {
      /* ignore private mode / file:// storage restrictions */
    }

    if (updateUrl && global.history && global.history.replaceState) {
      try {
        var url = new URL(global.location.href);
        url.searchParams.set("lang", lang);
        global.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (_) {
        /* ignore file:// URL edge cases */
      }
    }
  }

  /* --------------------------------------------------------------------------
     Rendering: Static i18n Attributes & Metadata
     -------------------------------------------------------------------------- */

  function updateDocumentMeta(copy) {
    doc.documentElement.lang = copy.langCode;
    doc.title = copy.meta.title;

    var descMeta = doc.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", copy.meta.description);

    var ogLocale = doc.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", copy.meta.ogLocale);

    var ogTitle = doc.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", copy.meta.title);

    var ogDesc = doc.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", copy.meta.description);
  }

  function updateLangButtons() {
    var btns = doc.querySelectorAll(".lang-switch button[data-lang]");
    for (var i = 0; i < btns.length; i++) {
      var isCurrent = btns[i].dataset.lang === state.lang;
      btns[i].setAttribute("aria-pressed", isCurrent ? "true" : "false");
    }
  }

  function renderTextBindings(copy) {
    var nodes = doc.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var val = resolvePath(copy, nodes[i].dataset.i18n);
      if (typeof val === "string") {
        nodes[i].textContent = val;
      }
    }

    var altNodes = doc.querySelectorAll("[data-alt-key]");
    for (var j = 0; j < altNodes.length; j++) {
      var altVal = copy.alts && copy.alts[altNodes[j].dataset.altKey];
      if (typeof altVal === "string") {
        altNodes[j].setAttribute("alt", altVal);
      }
    }

    /* Update menu button & aria labels */
    if (dom.menuBtn) {
      dom.menuBtn.setAttribute(
        "aria-label",
        state.drawerOpen ? copy.nav.menuClose : copy.nav.menuOpen
      );
    }
    if (dom.drawerClose) {
      dom.drawerClose.setAttribute("aria-label", copy.nav.menuClose);
    }
    if (dom.proximitySection) {
      dom.proximitySection.setAttribute("aria-label", copy.proximity.ariaLabel);
    }

    var extra = getExtra();
    if (dom.estName) dom.estName.placeholder = copy.pricing.estimator.namePlaceholder;
    if (dom.estNotes) dom.estNotes.placeholder = copy.pricing.estimator.notesPlaceholder;

    var decA = doc.getElementById("step-adults-minus");
    var incA = doc.getElementById("step-adults-plus");
    var decC = doc.getElementById("step-children-minus");
    var incC = doc.getElementById("step-children-plus");
    if (decA) decA.setAttribute("aria-label", extra.decAdults);
    if (incA) incA.setAttribute("aria-label", extra.incAdults);
    if (decC) decC.setAttribute("aria-label", extra.decChildren);
    if (incC) incC.setAttribute("aria-label", extra.incChildren);

    var mapImg = doc.querySelector('img[src="img/portocolom-map.webp"]');
    if (mapImg) mapImg.setAttribute("alt", extra.mapAlt);
    var stillImg = doc.querySelector('img[src="img/mediterranean-still-life.webp"]');
    if (stillImg) stillImg.setAttribute("alt", extra.stillAlt);

    /* Lightbox control labels */
    if (dom.lbClose) dom.lbClose.setAttribute("aria-label", copy.apartments.labels.close);
    if (dom.lbPrev) dom.lbPrev.setAttribute("aria-label", copy.apartments.labels.prev);
    if (dom.lbNext) dom.lbNext.setAttribute("aria-label", copy.apartments.labels.next);
  }

  /* --------------------------------------------------------------------------
     Rendering: Dynamic Sections
     -------------------------------------------------------------------------- */

  function renderHero(copy) {
    /* Stylize "Cala Marçal" in italic serif inside the single <h1> */
    if (dom.heroTitle) {
      var titleStr = copy.hero.title;
      var marker = "Cala Marçal";
      var idx = titleStr.indexOf(marker);
      dom.heroTitle.textContent = "";
      if (idx !== -1) {
        dom.heroTitle.appendChild(doc.createTextNode(titleStr.slice(0, idx)));
        dom.heroTitle.appendChild(el("em", { text: marker }));
        dom.heroTitle.appendChild(doc.createTextNode(titleStr.slice(idx + marker.length)));
      } else {
        dom.heroTitle.textContent = titleStr;
      }
    }

    if (dom.heroFacts) {
      dom.heroFacts.textContent = "";
      for (var i = 0; i < copy.hero.facts.length; i++) {
        var f = copy.hero.facts[i];
        dom.heroFacts.appendChild(
          el("span", null, [
            el("strong", { text: f.value }),
            " " + f.label
          ])
        );
      }
    }

    /* Quick bar selects (preserving selected values) */
    var extra = getExtra();
    if (dom.qbGuests) {
      var prevGuests = dom.qbGuests.value || "2";
      dom.qbGuests.textContent = "";
      for (var g = 1; g <= 4; g++) {
        var gLabel = g === 1 ? extra.guest1 : extra.guestsN.replace("{n}", String(g));
        var opt = el("option", { value: String(g), text: gLabel });
        if (String(g) === prevGuests) opt.selected = true;
        dom.qbGuests.appendChild(opt);
      }
    }

    renderApartmentSelects(copy);
  }

  function renderApartmentSelects(copy) {
    var selects = [dom.qbApt, dom.estApt];
    for (var s = 0; s < selects.length; s++) {
      var sel = selects[s];
      if (!sel) continue;
      var prevVal = sel.value || "any";
      var isEstimator = sel === dom.estApt;
      sel.textContent = "";
      sel.appendChild(el("option", { value: "any", text: copy.pricing.estimator.anyApartment }));
      for (var i = 0; i < APTS.length; i++) {
        var apt = APTS[i];
        var item = copy.apartments.items[apt.n];
        var label = isEstimator
          ? item.name + " — " + apt.m2 + " " + copy.apartments.labels.m2 + " (" + apt.lic + ")"
          : item.name + " (" + apt.m2 + " " + copy.apartments.labels.m2 + ")";
        sel.appendChild(el("option", { value: String(apt.n), text: label }));
      }
      sel.value = prevVal;
    }
  }

  function renderProximity(copy) {
    if (!dom.proximityGrid) return;
    dom.proximityGrid.textContent = "";
    var items = copy.proximity.items;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      dom.proximityGrid.appendChild(
        el("li", { class: it.key ? "proximity-item proximity-item--key is-key" : "proximity-item" }, [
          el("span", { class: "proximity-distance", text: it.dist }),
          el("span", { class: "proximity-place", text: it.place })
        ])
      );
    }
  }

  function renderAmenities(copy) {
    if (!dom.amenitiesGrid) return;
    dom.amenitiesGrid.textContent = "";
    var list = copy.house.amenities;
    for (var i = 0; i < list.length; i++) {
      var am = list[i];
      var numStr = String(i + 1).padStart(2, "0");
      dom.amenitiesGrid.appendChild(
        el("div", { class: "amenity-item" }, [
          el("span", { class: "amenity-item__num", "aria-hidden": "true", text: numStr }),
          el("dt", { class: "amenity-item__title", text: am.title }),
          el("dd", { class: "amenity-item__desc", text: am.desc })
        ])
      );
    }
  }

  function renderApartments(copy) {
    if (!dom.aptStack) return;
    var labels = copy.apartments.labels;
    var roomLabels = copy.apartments.roomLabels;
    var alreadyVisible = {};
    var existingCards = dom.aptStack.querySelectorAll(".apt-card");
    for (var e = 0; e < existingCards.length; e++) {
      if (existingCards[e].classList.contains("is-visible")) {
        alreadyVisible[existingCards[e].dataset.apt] = true;
      }
    }

    dom.aptStack.textContent = "";

    for (var i = 0; i < APTS.length; i++) {
      var apt = APTS[i];
      var info = copy.apartments.items[apt.n];
      var lowRate = RATES[apt.g][0];
      var previewIdx = state.aptPreviewIndex[apt.n];
      if (previewIdx == null || previewIdx < 0 || previewIdx >= apt.imgs.length) {
        previewIdx = getCoverIndex(apt);
        state.aptPreviewIndex[apt.n] = previewIdx;
      }

      var featuredPhoto = apt.imgs[previewIdx];
      var featuredDim = SIZE[featuredPhoto[0]] || [1200, 675];
      var featuredRoom = roomLabels[featuredPhoto[1]] || "";

      /* Header */
      var header = el("header", { class: "apt-header" }, [
        el("span", { class: "apt-num", "aria-hidden": "true", text: String(apt.n).padStart(2, "0") }),
        el("div", { class: "apt-title-group" }, [
          el("div", { class: "apt-title-row" }, [
            el("h3", { text: info.name }),
            el("span", { class: "license-code", text: apt.lic })
          ]),
          el("p", { class: "apt-tagline", text: info.tagline })
        ]),
        el("div", { class: "apt-price" }, [
          el("span", { class: "apt-price__from", text: labels.from }),
          el("span", { class: "apt-price__value", text: formatEUR(lowRate) }),
          el("span", { class: "apt-price__unit", text: labels.night })
        ])
      ]);

      /* Featured photo button */
      var featuredBtn = el(
        "button",
        {
          type: "button",
          class: "apt-featured",
          "aria-label": labels.viewGallery + " — " + info.name,
          dataset: { openLightbox: apt.n, photoIndex: previewIdx }
        },
        [
          el("img", {
            src: "img/" + featuredPhoto[0] + ".webp",
            alt: info.name + " — " + featuredRoom,
            width: featuredDim[0],
            height: featuredDim[1],
            loading: "lazy",
            decoding: "async"
          }),
          el("span", { class: "apt-featured__caption", text: featuredRoom }),
          el("span", { class: "apt-featured__count", text: apt.imgs.length + " " + labels.photos })
        ]
      );

      /* 4 Curated thumbnails */
      var thumbIndices = APT_THUMB_INDICES[apt.n] || [1, 2, 3, 4];
      var thumbsWrap = el("div", { class: "apt-thumbs" });
      for (var t = 0; t < thumbIndices.length; t++) {
        var photoIdx = thumbIndices[t];
        var photoPair = apt.imgs[photoIdx] || apt.imgs[0];
        var dim = SIZE[photoPair[0]] || [1200, 675];
        var rLabel = roomLabels[photoPair[1]] || "";
        var isMoreSlot = t === thumbIndices.length - 1;
        var remaining = Math.max(1, apt.imgs.length - thumbIndices.length);

        var thumbChildren = [
          el("img", {
            src: "img/" + photoPair[0] + ".webp",
            alt: info.name + " — " + rLabel,
            width: dim[0],
            height: dim[1],
            loading: "lazy",
            decoding: "async"
          })
        ];
        if (isMoreSlot) {
          thumbChildren.push(el("span", { class: "apt-thumb__more", text: "+" + remaining }));
        }

        var thumbAttrs = {
          type: "button",
          class: "apt-thumb",
          "aria-label": isMoreSlot ? labels.viewGallery + " — " + info.name : rLabel,
          dataset: isMoreSlot
            ? { openLightbox: apt.n, photoIndex: photoIdx }
            : { aptThumb: apt.n, photoIndex: photoIdx }
        };
        if (!isMoreSlot && photoIdx === previewIdx) {
          thumbAttrs["aria-current"] = "true";
        }
        thumbsWrap.appendChild(el("button", thumbAttrs, thumbChildren));
      }

      var galleryLayout = el("div", { class: "apt-gallery-layout" }, [featuredBtn, thumbsWrap]);

      /* Metadata strip */
      var metaStrip = el("ul", { class: "apt-meta-strip" });
      for (var h = 0; h < info.highlights.length; h++) {
        metaStrip.appendChild(el("li", { text: info.highlights[h] }));
      }
      metaStrip.appendChild(el("li", { text: labels.guests }));

      /* CTA row */
      var extra = getExtra();
      var detailLabel = extra.viewDetails + " →";
      var ctaRow = el("div", { class: "apt-cta-row" }, [
        el("p", { text: info.desc }),
        el("div", { class: "apt-cta-actions" }, [
          el("a", {
            class: "btn btn--ghost btn--sm",
            href: "loremar-" + apt.n + ".html?lang=" + encodeURIComponent(state.lang),
            text: detailLabel,
            dataset: { aptPage: apt.n }
          }),
          el("button", {
            type: "button",
            class: "btn btn--outline",
            text: labels.viewGallery,
            dataset: { openLightbox: apt.n, photoIndex: previewIdx }
          }),
          el("button", {
            type: "button",
            class: "btn btn--primary",
            text: labels.selectForEstimate,
            dataset: { selectApt: apt.n }
          })
        ])
      ]);

      var cardClass = alreadyVisible[String(apt.n)] ? "apt-card reveal is-visible" : "apt-card reveal";
      var card = el(
        "article",
        {
          class: cardClass,
          id: apt.slug,
          dataset: { apt: apt.n }
        },
        [header, galleryLayout, metaStrip, ctaRow]
      );

      dom.aptStack.appendChild(card);
      observeRevealElement(card);
    }
  }

  function swapApartmentPreview(aptNum, photoIndex) {
    var apt = getAptByNumber(aptNum);
    var idx = Number(photoIndex);
    if (isNaN(idx) || idx < 0 || idx >= apt.imgs.length) return;

    state.aptPreviewIndex[apt.n] = idx;
    var copy = getCopy();
    var info = copy.apartments.items[apt.n];
    var photo = apt.imgs[idx];
    var dim = SIZE[photo[0]] || [1200, 675];
    var roomLabel = copy.apartments.roomLabels[photo[1]] || "";

    var card = doc.querySelector('.apt-card[data-apt="' + apt.n + '"]');
    if (!card) return;

    var featuredBtn = card.querySelector(".apt-featured");
    if (featuredBtn) {
      featuredBtn.dataset.photoIndex = String(idx);
      var img = featuredBtn.querySelector("img");
      if (img) {
        img.src = "img/" + photo[0] + ".webp";
        img.alt = info.name + " — " + roomLabel;
        img.width = dim[0];
        img.height = dim[1];
      }
      var cap = featuredBtn.querySelector(".apt-featured__caption");
      if (cap) cap.textContent = roomLabel;
    }

    var galleryBtn = card.querySelector(".apt-cta-actions [data-open-lightbox]");
    if (galleryBtn) {
      galleryBtn.dataset.photoIndex = String(idx);
    }

    var thumbs = card.querySelectorAll("[data-apt-thumb]");
    for (var i = 0; i < thumbs.length; i++) {
      if (Number(thumbs[i].dataset.photoIndex) === idx) {
        thumbs[i].setAttribute("aria-current", "true");
      } else {
        thumbs[i].removeAttribute("aria-current");
      }
    }
  }

  function renderPricing(copy) {
    var seasonClasses = ["season-card--low", "season-card--mid", "season-card--midhigh", "season-card--peak"];

    /* 4 Season Cards */
    if (dom.seasonCards) {
      dom.seasonCards.textContent = "";
      for (var s = 0; s < copy.pricing.seasons.length; s++) {
        var sc = copy.pricing.seasons[s];
        var priceRange =
          formatEUR(RATES[0][s]) +
          " – " +
          formatEUR(RATES[1][s]) +
          " " +
          copy.apartments.labels.night;
        dom.seasonCards.appendChild(
          el("article", { class: "season-card " + seasonClasses[s], dataset: { season: s } }, [
            el("span", { class: "season-card__label", text: sc.name }),
            el("span", { class: "season-card__months", text: sc.months }),
            el("span", { class: "season-card__price", text: priceRange }),
            el("p", { class: "season-card__desc", text: sc.desc })
          ])
        );
      }
    }

    /* 12-Month Rate Matrix */
    if (dom.rateMatrix) {
      var months = getMonthShortNames(copy.locale);
      var maxRate = RATES[1][3]; // 130
      dom.rateMatrix.textContent = "";

      dom.rateMatrix.appendChild(el("caption", { class: "sr-only", text: copy.pricing.tableCaption }));

      var headRow = el("tr", null, [el("th", { scope: "col" })]);
      for (var m = 0; m < 12; m++) {
        headRow.appendChild(el("th", { scope: "col", text: months[m] }));
      }
      dom.rateMatrix.appendChild(el("thead", null, [headRow]));

      var tbody = el("tbody");
      for (var g = 0; g < RATES.length; g++) {
        var tr = el("tr", null, [el("th", { scope: "row", text: copy.pricing.groups[g] })]);
        for (var mo = 0; mo < 12; mo++) {
          var sIdx = SEASON[mo];
          var rate = RATES[g][sIdx];
          var barPct = Math.round((rate / maxRate) * 100);
          tr.appendChild(
            el("td", { class: "s" + sIdx }, [
              formatEUR(rate),
              el("span", { class: "rate-bar", style: "width:" + barPct + "%" })
            ])
          );
        }
        tbody.appendChild(tr);
      }
      dom.rateMatrix.appendChild(tbody);
    }

    /* Policy Notes */
    if (dom.policyNotes) {
      dom.policyNotes.textContent = "";
      for (var p = 0; p < copy.pricing.policies.length; p++) {
        var pol = copy.pricing.policies[p];
        dom.policyNotes.appendChild(
          el("li", null, [el("strong", { text: pol.lead }), " " + pol.text])
        );
      }
    }
  }

  function renderBeachChecklist(copy) {
    if (!dom.beachChecklist) return;
    dom.beachChecklist.textContent = "";
    for (var i = 0; i < copy.beach.checklist.length; i++) {
      dom.beachChecklist.appendChild(el("li", { text: copy.beach.checklist[i] }));
    }
  }

  function renderPlaceList(container, places) {
    if (!container) return;
    container.textContent = "";
    for (var i = 0; i < places.length; i++) {
      var p = places[i];
      var headChildren = [el("strong", { text: p.name })];
      if (p.dist) {
        headChildren.push(el("span", { class: "place-list__dist", text: p.dist }));
      }
      container.appendChild(
        el("li", null, [
          el("div", { class: "place-list__head" }, headChildren),
          el("p", { class: "place-list__desc", text: p.desc })
        ])
      );
    }
  }

  function renderAreaGuide(copy) {
    renderPlaceList(dom.beachesList, copy.area.beaches);
    renderPlaceList(dom.tripsList, copy.area.trips);

    /* 7-day nearby markets strip */
    if (dom.marketWeek) {
      dom.marketWeek.textContent = "";
      var days = copy.area.markets.daysShort;
      var nearby = copy.area.markets.nearby;
      for (var d = 0; d < 7; d++) {
        var entries = nearby[d] || [];
        var active = entries.length > 0;
        dom.marketWeek.appendChild(
          el("div", { class: active ? "market-day is-active" : "market-day" }, [
            el("span", { class: "market-day__name", text: days[d] }),
            el("small", { text: active ? entries.join(" · ") : "—" })
          ])
        );
      }
    }

    /* Full 7-day island market directory */
    if (dom.allMarketsList) {
      dom.allMarketsList.textContent = "";
      var all = copy.area.markets.all;
      for (var a = 0; a < all.length; a++) {
        dom.allMarketsList.appendChild(el("dt", { text: all[a][0] }));
        dom.allMarketsList.appendChild(el("dd", { text: all[a][1] }));
      }
    }

    setActiveGuideTab(state.activeTab, false);
  }

  function renderFaqs(copy) {
    if (!dom.faqList) return;
    /* Preserve which FAQ items the user currently has open */
    var openIndices = {};
    var existing = dom.faqList.querySelectorAll("details.faq-item");
    for (var i = 0; i < existing.length; i++) {
      if (existing[i].open) openIndices[i] = true;
    }

    dom.faqList.textContent = "";
    var items = copy.faq.items;
    for (var j = 0; j < items.length; j++) {
      var details = el("details", { class: "faq-item" }, [
        el("summary", { text: items[j].q }),
        el("div", { class: "faq-item__answer" }, [el("p", { text: items[j].a })])
      ]);
      if (openIndices[j]) details.open = true;
      dom.faqList.appendChild(details);
    }
  }

  /* --------------------------------------------------------------------------
     V2: Cross-Page Language Links, Trust & House Rules, Dual Map Toggle
     -------------------------------------------------------------------------- */

  function buildLangHref(rawHref, lang) {
    if (!rawHref) return rawHref;
    var hashIdx = rawHref.indexOf("#");
    var baseAndQuery = hashIdx !== -1 ? rawHref.slice(0, hashIdx) : rawHref;
    var hashPart = hashIdx !== -1 ? rawHref.slice(hashIdx) : "";
    var qIdx = baseAndQuery.indexOf("?");
    var basePath = qIdx !== -1 ? baseAndQuery.slice(0, qIdx) : baseAndQuery;
    var queryStr = qIdx !== -1 ? baseAndQuery.slice(qIdx + 1) : "";
    try {
      var params = new URLSearchParams(queryStr);
      params.set("lang", lang);
      return basePath + "?" + params.toString() + hashPart;
    } catch (_) {
      return basePath + "?lang=" + encodeURIComponent(lang) + hashPart;
    }
  }

  function syncCrossPageLangLinks() {
    var links = doc.querySelectorAll('a[href^="loremar-"], a[href^="guia-loremar"]');
    for (var i = 0; i < links.length; i++) {
      var raw = links[i].getAttribute("href");
      if (raw) {
        links[i].setAttribute("href", buildLangHref(raw, state.lang));
      }
    }
  }

  function renderTrustAndRules() {
    var extra = getExtra();
    var v2 = getV2();
    var v2Copy = getV2Copy();

    if (dom.footerPagesTitle) {
      dom.footerPagesTitle.textContent = extra.footerPagesTitle;
    }

    if (!v2Copy || !v2Copy.trust) return;
    var trust = v2Copy.trust;

    if (dom.footerGuideLink && trust.guideBtn) {
      dom.footerGuideLink.textContent = trust.guideBtn;
    }

    if (dom.trustEyebrow) dom.trustEyebrow.textContent = trust.eyebrow;
    if (dom.trustTitle) dom.trustTitle.textContent = trust.title;
    if (dom.trustSubtitle) dom.trustSubtitle.textContent = trust.subtitle;

    if (dom.trustPillars && Array.isArray(trust.pillars)) {
      dom.trustPillars.textContent = "";
      for (var i = 0; i < trust.pillars.length; i++) {
        var pillar = trust.pillars[i];
        dom.trustPillars.appendChild(
          el("li", { class: "trust-pillar" }, [
            el("span", { class: "trust-pillar__num", "aria-hidden": "true", text: pillar.num }),
            el("h3", { class: "trust-pillar__title", text: pillar.title }),
            el("p", { class: "trust-pillar__desc", text: pillar.desc })
          ])
        );
      }
    }

    if (dom.rulesEyebrow) dom.rulesEyebrow.textContent = trust.rulesEyebrow;
    if (dom.rulesTitle) dom.rulesTitle.textContent = trust.rulesTitle;

    if (dom.rulesList && Array.isArray(trust.rules)) {
      dom.rulesList.textContent = "";
      for (var r = 0; r < trust.rules.length; r++) {
        var rule = trust.rules[r];
        dom.rulesList.appendChild(
          el("div", { class: "rules-list__row" }, [
            el("dt", { text: rule.label }),
            el("dd", { text: rule.value })
          ])
        );
      }
    }

    if (dom.policyEyebrow) dom.policyEyebrow.textContent = trust.policyEyebrow;
    if (dom.policyTitle) dom.policyTitle.textContent = trust.policyTitle;

    if (dom.policyChecks && Array.isArray(trust.policyPoints)) {
      dom.policyChecks.textContent = "";
      for (var p = 0; p < trust.policyPoints.length; p++) {
        dom.policyChecks.appendChild(el("li", { text: trust.policyPoints[p] }));
      }
    }

    if (dom.verifiedEyebrow) dom.verifiedEyebrow.textContent = trust.verifiedEyebrow;
    if (dom.verifiedText) dom.verifiedText.textContent = trust.verifiedText;

    var platforms = v2 && v2.REVIEWS && v2.REVIEWS.PLATFORMS ? v2.REVIEWS.PLATFORMS : null;
    if (dom.verifiedGoogleBtn) {
      dom.verifiedGoogleBtn.textContent = trust.googleBtn;
      if (platforms && platforms.googleMapsUrl) {
        dom.verifiedGoogleBtn.setAttribute("href", platforms.googleMapsUrl);
      }
    }
    if (dom.verifiedBookingBtn) {
      dom.verifiedBookingBtn.textContent = trust.bookingBtn;
      if (platforms && platforms.bookingUrl) {
        dom.verifiedBookingBtn.setAttribute("href", platforms.bookingUrl);
      }
    }
    if (dom.verifiedGuideBtn) {
      dom.verifiedGuideBtn.textContent = trust.guideBtn;
    }
  }

  function getMapPoints() {
    var v2 = getV2();
    return v2 && Array.isArray(v2.MAP_POINTS) ? v2.MAP_POINTS : [];
  }

  function buildMapPopup(point) {
    var lang = state.lang;
    var distText = (point.dist && (point.dist[lang] || point.dist[DEFAULT_LANG])) || "";
    var nameText = (point.name && (point.name[lang] || point.name[DEFAULT_LANG])) || "";
    var noteText = (point.note && (point.note[lang] || point.note[DEFAULT_LANG])) || "";
    var distClass = "loremar-popup__dist";
    if (point.kind === "beach") {
      distClass += " loremar-popup__dist--beach";
    } else if (point.kind === "landmark") {
      distClass += " loremar-popup__dist--landmark";
    }
    return el("div", { class: "loremar-popup" }, [
      el("span", { class: distClass, text: distText }),
      el("strong", { class: "loremar-popup__title", text: nameText }),
      el("p", { class: "loremar-popup__note", text: noteText })
    ]);
  }

  function refreshInteractiveMapPopups() {
    if (!state.map.markers || !state.map.markers.length) return;
    for (var i = 0; i < state.map.markers.length; i++) {
      var entry = state.map.markers[i];
      if (!entry || !entry.marker || !entry.point) continue;
      try {
        entry.marker.setPopupContent(buildMapPopup(entry.point));
        var ptName =
          (entry.point.name && (entry.point.name[state.lang] || entry.point.name[DEFAULT_LANG])) || "";
        var markerEl = typeof entry.marker.getElement === "function" ? entry.marker.getElement() : null;
        if (markerEl && ptName) {
          markerEl.setAttribute("title", ptName);
          markerEl.setAttribute("aria-label", ptName);
        }
      } catch (_) {
        /* ignore */
      }
    }
  }

  function renderMapStatusMessage(kind) {
    if (!dom.mapStatus) return;
    var v2Copy = getV2Copy();
    var mt = v2Copy && v2Copy.mapToggle ? v2Copy.mapToggle : null;
    var extra = getExtra();

    dom.mapStatus.textContent = "";

    if (kind === "loading") {
      dom.mapStatus.textContent = (mt && mt.loading) || "Loading interactive map…";
      dom.mapStatus.hidden = false;
      return;
    }

    if (kind === "error") {
      var mapsHref = CONTACT && CONTACT.mapsUrl
        ? CONTACT.mapsUrl
        : "https://www.google.com/maps/search/?api=1&query=Carrer+de+la+Gavina+21+07670+Portocolom";
      var mapsLabel = (mt && mt.openMaps) || "Open in Google Maps";
      var wrap = el("span", null, [
        el("span", { text: extra.mapOffline }),
        el("br"),
        el("a", {
          href: mapsHref,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn--outline btn--sm",
          style: "margin-top:0.75rem;",
          text: mapsLabel
        })
      ]);
      dom.mapStatus.appendChild(wrap);
      dom.mapStatus.hidden = false;
      return;
    }

    dom.mapStatus.hidden = true;
  }

  function renderMapToggleLabels() {
    var extra = getExtra();
    var v2Copy = getV2Copy();
    var mt = v2Copy && v2Copy.mapToggle ? v2Copy.mapToggle : null;

    if (dom.interactiveMap) {
      dom.interactiveMap.setAttribute("aria-label", extra.mapCanvasAria);
    }

    if (mt) {
      if (dom.mapToggleGroup) dom.mapToggleGroup.setAttribute("aria-label", mt.ariaLabel);
      if (dom.mapBtnIllustrated) dom.mapBtnIllustrated.textContent = mt.illustrated;
      if (dom.mapBtnInteractive) dom.mapBtnInteractive.textContent = mt.interactive;
      if (dom.mapCaptionInteractive) dom.mapCaptionInteractive.textContent = mt.captionInteractive;
    }

    if (state.map.status === "ready") {
      refreshInteractiveMapPopups();
      if (state.map.tilesFailed) {
        renderMapStatusMessage("error");
      }
    } else if (state.map.status === "loading" || state.map.status === "error") {
      renderMapStatusMessage(state.map.status);
    }
  }

  function initLeafletMap() {
    if (!dom.interactiveMap) return;
    if (state.map.instance) {
      state.map.status = "ready";
      if (!state.map.tilesFailed && dom.mapStatus) dom.mapStatus.hidden = true;
      try {
        state.map.instance.invalidateSize();
      } catch (_) {
        /* ignore */
      }
      return;
    }

    var L = global.L;
    if (!L || typeof L.map !== "function") {
      state.map.status = "error";
      renderMapStatusMessage("error");
      return;
    }

    try {
      var map = L.map(dom.interactiveMap, {
        center: [39.4125, 3.2605],
        zoom: 14,
        scrollWheelZoom: false
      });

      var anyTileLoaded = false;
      var osmErrors = 0;

      var osmLayer = L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
          maxZoom: 19
        }
      );

      osmLayer.on("tileload", function () {
        anyTileLoaded = true;
        state.map.tilesFailed = false;
        if (dom.mapStatus) dom.mapStatus.hidden = true;
      });

      osmLayer.on("tileerror", function () {
        osmErrors += 1;
        if (!anyTileLoaded && osmErrors >= 3) {
          state.map.tilesFailed = true;
          if (state.map.mode === "interactive") {
            renderMapStatusMessage("error");
          }
        }
      });

      osmLayer.addTo(map);

      var points = getMapPoints();
      var homeMarker = null;
      state.map.markers = [];

      for (var i = 0; i < points.length; i++) {
        var pt = points[i];
        var isHome = pt.kind === "home";
        var size = isHome ? 34 : 28;
        var half = size / 2;
        var pinKind = pt.kind === "beach" ? "beach" : pt.kind === "landmark" ? "landmark" : "home";
        var ptName = (pt.name && (pt.name[state.lang] || pt.name[DEFAULT_LANG])) || "";

        var icon = L.divIcon({
          className: "loremar-pin-icon",
          html: '<span class="loremar-pin loremar-pin--' + pinKind + '" aria-hidden="true"></span>',
          iconSize: [size, size],
          iconAnchor: [half, half],
          popupAnchor: [0, -(half + 2)]
        });

        var marker = L.marker([pt.lat, pt.lng], {
          icon: icon,
          title: ptName,
          alt: ptName,
          zIndexOffset: isHome ? 500 : 0
        }).addTo(map);

        marker.bindPopup(buildMapPopup(pt), {
          maxWidth: 270,
          closeButton: true
        });

        state.map.markers.push({ point: pt, marker: marker });
        if (pt.id === "loremar" || (isHome && !homeMarker)) {
          homeMarker = marker;
        }
      }

      state.map.instance = map;
      state.map.status = "ready";
      if (dom.mapStatus) dom.mapStatus.hidden = true;

      map.invalidateSize();
      if (homeMarker) {
        homeMarker.openPopup();
      }
      setTimeout(function () {
        try {
          if (state.map.instance) {
            state.map.instance.invalidateSize();
          }
        } catch (_) {
          /* ignore */
        }
      }, 120);
    } catch (_) {
      state.map.status = "error";
      renderMapStatusMessage("error");
    }
  }

  function loadLeafletAndInitMap() {
    if (state.map.status === "loading" || state.map.status === "ready") return;

    if (global.L && typeof global.L.map === "function") {
      initLeafletMap();
      return;
    }

    state.map.status = "loading";
    renderMapStatusMessage("loading");

    try {
      if (!doc.getElementById("leaflet-css")) {
        var cssLink = doc.createElement("link");
        cssLink.id = "leaflet-css";
        cssLink.rel = "stylesheet";
        cssLink.href = LEAFLET_CSS_URL;
        cssLink.onerror = function () {
          /* Non-fatal if CSS fails independently; JS handler covers full failure */
        };
        doc.head.appendChild(cssLink);
      }

      var prevScript = doc.getElementById("leaflet-js");
      if (prevScript && prevScript.parentNode) {
        prevScript.parentNode.removeChild(prevScript);
      }

      var settled = false;
      var timeoutId = setTimeout(function () {
        if (settled) return;
        settled = true;
        if (global.L && typeof global.L.map === "function") {
          initLeafletMap();
        } else {
          state.map.status = "error";
          renderMapStatusMessage("error");
        }
      }, 9000);

      var script = doc.createElement("script");
      script.id = "leaflet-js";
      script.src = LEAFLET_JS_URL;
      script.async = true;

      script.onload = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        if (global.L && typeof global.L.map === "function") {
          initLeafletMap();
        } else {
          state.map.status = "error";
          renderMapStatusMessage("error");
        }
      };

      script.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        state.map.status = "error";
        renderMapStatusMessage("error");
      };

      doc.head.appendChild(script);
    } catch (_) {
      state.map.status = "error";
      renderMapStatusMessage("error");
    }
  }

  function setMapMode(mode) {
    var isInteractive = mode === "interactive";
    state.map.mode = isInteractive ? "interactive" : "illustrated";

    if (dom.mapBtnIllustrated) {
      dom.mapBtnIllustrated.setAttribute("aria-pressed", isInteractive ? "false" : "true");
    }
    if (dom.mapBtnInteractive) {
      dom.mapBtnInteractive.setAttribute("aria-pressed", isInteractive ? "true" : "false");
    }
    if (dom.illustratedMapFrame) {
      dom.illustratedMapFrame.hidden = isInteractive;
    }
    if (dom.interactiveMapWrap) {
      dom.interactiveMapWrap.hidden = !isInteractive;
    }
    if (dom.mapCaptionInteractive) {
      dom.mapCaptionInteractive.hidden = !isInteractive;
    }

    if (isInteractive) {
      if (state.map.status === "ready" && state.map.instance) {
        setTimeout(function () {
          try {
            if (state.map.instance) {
              state.map.instance.invalidateSize();
            }
          } catch (_) {
            /* ignore */
          }
        }, 60);
      } else {
        loadLeafletAndInitMap();
      }
    }
  }

  /* --------------------------------------------------------------------------
     Live Stay Estimator & Direct Message Composer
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
    var extra = getExtra();

    updateStepperUI();

    var inStr = dom.estIn ? dom.estIn.value : "";
    var outStr = dom.estOut ? dom.estOut.value : "";
    var aptVal = dom.estApt ? dom.estApt.value : "any";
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

    /* Reset breakdown views */
    if (dom.pbRows) {
      dom.pbRows.textContent = "";
      dom.pbRows.hidden = true;
    }
    if (dom.pbWarn) {
      dom.pbWarn.textContent = "";
      dom.pbWarn.hidden = true;
    }

    var estimateSummaryForMsg = "";
    var nightsLabel = extra.tbd;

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
      /* Valid dates & guest count <= 4: compute exact multi-season breakdown */
      nightsLabel = nights + " " + (nights === 1 ? estCopy.night1 : estCopy.nights);
      var bases = calculateNightlyBase(inDate, nights);
      var extraAdults = Math.max(0, state.adults - PRICING_RULES.baseGuests);
      var extraFee = extraAdults * PRICING_RULES.extraAdultRate * nights;
      var ecotasa = calculateEcotasa(state.adults, nights);

      var totalText;
      var baseRowVal;
      if (aptVal === "any") {
        var lowTotal = bases.base0 + extraFee;
        var highTotal = bases.base1 + extraFee;
        totalText = formatEUR(lowTotal) + " – " + formatEUR(highTotal);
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

    /* Build localized inquiry message */
    var aptNameForMsg;
    if (aptVal === "any") {
      aptNameForMsg = estCopy.anyApartmentShort;
    } else {
      var chosenInfo = copy.apartments.items[Number(aptVal)];
      aptNameForMsg = chosenInfo ? chosenInfo.name : estCopy.anyApartmentShort;
    }

    var msg = estCopy.buildMessage({
      apt: aptNameForMsg,
      i: inDate ? formatReadableDate(inDate, copy.locale) : extra.flexible,
      o: outDate ? formatReadableDate(outDate, copy.locale) : extra.flexible,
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
      dom.btnMail.href =
        "mailto:" +
        CONTACT.email +
        "?subject=" +
        encodeURIComponent(extra.mailSubject) +
        "&body=" +
        encodeURIComponent(msg);
    }
  }

  function handleArrivalChange(inInput, outInput) {
    if (!inInput || !outInput) return;
    var inDate = parseISODate(inInput.value);
    if (!inDate) return;

    var minOut = toISODate(addDaysUTC(inDate, 1));
    outInput.min = minOut;

    var outDate = parseISODate(outInput.value);
    if (!outDate || outDate.getTime() <= inDate.getTime()) {
      outInput.value = toISODate(addDaysUTC(inDate, 7));
    }
  }

  /* --------------------------------------------------------------------------
     Accessible Local Guide Tabs (Beaches / Trips / Markets)
     -------------------------------------------------------------------------- */

  function setActiveGuideTab(tabKey, moveFocus) {
    state.activeTab = tabKey;
    var tabs = doc.querySelectorAll(".guide-tabs [role='tab']");
    var panels = {
      beaches: doc.getElementById("panel-beaches"),
      trips: doc.getElementById("panel-trips"),
      markets: doc.getElementById("panel-markets")
    };

    for (var i = 0; i < tabs.length; i++) {
      var tab = tabs[i];
      var isSelected = tab.dataset.tab === tabKey;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
      tab.classList.toggle("is-active", isSelected);
      if (isSelected && moveFocus) {
        tab.focus();
      }
    }

    var pKeys = Object.keys(panels);
    for (var j = 0; j < pKeys.length; j++) {
      var panel = panels[pKeys[j]];
      if (panel) {
        panel.hidden = pKeys[j] !== tabKey;
      }
    }
  }

  /* --------------------------------------------------------------------------
     Fullscreen Lightbox Gallery Modal
     -------------------------------------------------------------------------- */

  function renderLightboxSlide() {
    var copy = getCopy();
    var apt = getAptByNumber(state.lightbox.aptNum);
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

    /* Preload next & prev images quietly */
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

    /* Update active thumbnail */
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
    var apt = getAptByNumber(state.lightbox.aptNum);
    var aptName = copy.apartments.items[apt.n].name;

    dom.lbThumbs.textContent = "";
    for (var i = 0; i < apt.imgs.length; i++) {
      var pair = apt.imgs[i];
      var rLabel = copy.apartments.roomLabels[pair[1]] || "";
      var btn = el(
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
      );
      dom.lbThumbs.appendChild(btn);
    }
  }

  function openLightbox(aptNum, photoIndex, triggerEl) {
    state.lightbox.aptNum = Number(aptNum) || 1;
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
    if (dom.lbClose) {
      dom.lbClose.focus();
    }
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
     Mobile Navigation Drawer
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
     Header Scroll State, Active Section Observer & Mobile Bar Observer
     -------------------------------------------------------------------------- */

  function updateHeaderScrolled() {
    if (!dom.header) return;
    dom.header.classList.toggle("scrolled", global.scrollY > 32);
  }

  function updateMobileBarVisibility() {
    if (!dom.mobileBar) return;
    var show = !state.heroVisible && !state.askVisible;
    dom.mobileBar.classList.toggle("is-visible", show);
    dom.mobileBar.setAttribute("aria-hidden", show ? "false" : "true");
  }

  function setupObservers() {
    var prefersReduced =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* 1. Reveal-on-scroll IntersectionObserver */
    doc.documentElement.classList.add("js-reveal");
    var reveals = doc.querySelectorAll(".reveal");

    if (prefersReduced || !("IntersectionObserver" in global)) {
      for (var i = 0; i < reveals.length; i++) {
        reveals[i].classList.add("is-visible");
      }
    } else {
      revealObserver = new IntersectionObserver(
        function (entries) {
          for (var e = 0; e < entries.length; e++) {
            if (entries[e].isIntersecting) {
              entries[e].target.classList.add("is-visible");
              revealObserver.unobserve(entries[e].target);
            }
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
      );

      for (var r = 0; r < reveals.length; r++) {
        observeRevealElement(reveals[r]);
      }
    }

    if (!("IntersectionObserver" in global)) {
      return;
    }

    /* 2. Active Section Highlighting in Primary Nav */
    var navLinks = doc.querySelectorAll(".main-nav a[data-nav]");
    var sectionIds = ["apartments", "prices", "beach", "area", "hosts", "faq"];
    var sectionRatios = {};

    var navObserver = new IntersectionObserver(
      function (entries) {
        for (var e = 0; e < entries.length; e++) {
          var id = entries[e].target.id;
          sectionRatios[id] = entries[e].isIntersecting ? entries[e].intersectionRatio : 0;
        }
        var bestId = null;
        var bestRatio = 0;
        for (var k = 0; k < sectionIds.length; k++) {
          var sid = sectionIds[k];
          if ((sectionRatios[sid] || 0) > bestRatio) {
            bestRatio = sectionRatios[sid];
            bestId = sid;
          }
        }
        for (var n = 0; n < navLinks.length; n++) {
          navLinks[n].classList.toggle("is-active", navLinks[n].dataset.nav === bestId);
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6], rootMargin: "-20% 0px -45% 0px" }
    );

    for (var s = 0; s < sectionIds.length; s++) {
      var sec = doc.getElementById(sectionIds[s]);
      if (sec) navObserver.observe(sec);
    }

    /* 3. Sticky Mobile Booking Bar Visibility */
    var heroEl = doc.getElementById("top");
    var askEl = doc.getElementById("ask");

    if (heroEl) {
      var heroObs = new IntersectionObserver(
        function (entries) {
          state.heroVisible = entries[0].isIntersecting;
          updateMobileBarVisibility();
        },
        { threshold: 0.1 }
      );
      heroObs.observe(heroEl);
    }

    if (askEl) {
      var askObs = new IntersectionObserver(
        function (entries) {
          state.askVisible = entries[0].isIntersecting;
          updateMobileBarVisibility();
        },
        { threshold: 0.15 }
      );
      askObs.observe(askEl);
    }
  }

  function observeRevealElement(node) {
    if (!node || node.classList.contains("is-visible")) return;
    var rect = node.getBoundingClientRect();
    if (rect.top < global.innerHeight * 0.96) {
      node.classList.add("is-visible");
      return;
    }
    if (revealObserver) {
      revealObserver.observe(node);
    } else {
      node.classList.add("is-visible");
    }
  }

  /* --------------------------------------------------------------------------
     Language Switch Master Routine
     -------------------------------------------------------------------------- */

  function applyLanguage(lang, updateUrl) {
    var normalized = normalizeLang(lang) || DEFAULT_LANG;
    state.lang = normalized;
    persistLang(normalized, updateUrl);

    var copy = getCopy();
    updateDocumentMeta(copy);
    updateLangButtons();
    renderTextBindings(copy);
    renderHero(copy);
    renderProximity(copy);
    renderAmenities(copy);
    renderApartments(copy);
    renderPricing(copy);
    renderBeachChecklist(copy);
    renderAreaGuide(copy);
    renderTrustAndRules();
    renderMapToggleLabels();
    renderFaqs(copy);
    updateEstimator();
    syncCrossPageLangLinks();

    if (state.lightbox.open) {
      buildLightboxThumbs();
      renderLightboxSlide();
    }
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */

  function copyInquiryText() {
    var text = dom.inquiryPreview ? dom.inquiryPreview.textContent : "";
    if (!text) return;

    var copy = getCopy();
    function showCopied() {
      if (!dom.btnCopy) return;
      dom.btnCopy.textContent = copy.pricing.estimator.copied;
      if (state.copyTimer) clearTimeout(state.copyTimer);
      state.copyTimer = setTimeout(function () {
        if (dom.btnCopy) {
          dom.btnCopy.textContent = getCopy().pricing.estimator.copy;
        }
      }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied, function () {
        fallbackCopy(text, showCopied);
      });
    } else {
      fallbackCopy(text, showCopied);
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

  function bindEvents() {
    /* Scroll listener for header */
    global.addEventListener("scroll", updateHeaderScrolled, { passive: true });

    /* Language switchers (desktop header + mobile drawer) */
    doc.addEventListener("click", function (e) {
      var langBtn = e.target.closest(".lang-switch button[data-lang]");
      if (langBtn) {
        var nextLang = langBtn.dataset.lang;
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang, true);
        }
        return;
      }

      /* Apartment thumbnail preview swap */
      var thumbBtn = e.target.closest("[data-apt-thumb]");
      if (thumbBtn) {
        swapApartmentPreview(thumbBtn.dataset.aptThumb, thumbBtn.dataset.photoIndex);
        return;
      }

      /* Lightbox trigger (featured photo, +N badge, or gallery CTA) */
      var lbTrigger = e.target.closest("[data-open-lightbox]");
      if (lbTrigger) {
        openLightbox(lbTrigger.dataset.openLightbox, lbTrigger.dataset.photoIndex, lbTrigger);
        return;
      }

      /* Select apartment for estimate CTA */
      var selectAptBtn = e.target.closest("[data-select-apt]");
      if (selectAptBtn) {
        var aptVal = String(selectAptBtn.dataset.selectApt);
        if (dom.estApt) dom.estApt.value = aptVal;
        if (dom.qbApt) dom.qbApt.value = aptVal;
        updateEstimator();
        var askEl = doc.getElementById("ask");
        if (askEl) {
          askEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      /* Lightbox thumbnail click */
      var lbThumb = e.target.closest("#lightbox-thumbs button[data-lb-index]");
      if (lbThumb) {
        state.lightbox.index = Number(lbThumb.dataset.lbIndex) || 0;
        renderLightboxSlide();
        return;
      }

      /* Guest steppers */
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

      /* Dual Illustrated / Interactive Map toggle */
      var mapModeBtn = e.target.closest("[data-map-mode]");
      if (mapModeBtn) {
        setMapMode(mapModeBtn.dataset.mapMode);
        return;
      }

      /* Close mobile drawer when any drawer link is clicked */
      if (state.drawerOpen && e.target.closest("[data-drawer-close]")) {
        setDrawerOpen(false, false);
        return;
      }
    });

    /* Mobile drawer open/close buttons */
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

    /* Quick Stay Bar -> sync to Estimator */
    if (dom.qbIn) {
      dom.qbIn.addEventListener("change", function () {
        handleArrivalChange(dom.qbIn, dom.qbOut);
      });
    }
    if (dom.quickBar) {
      dom.quickBar.addEventListener("submit", function (e) {
        e.preventDefault();
        if (dom.qbIn && dom.estIn && dom.qbIn.value) {
          dom.estIn.value = dom.qbIn.value;
          handleArrivalChange(dom.estIn, dom.estOut);
        }
        if (dom.qbOut && dom.estOut && dom.qbOut.value) {
          dom.estOut.value = dom.qbOut.value;
        }
        if (dom.qbGuests) {
          var gCount = parseInt(dom.qbGuests.value, 10);
          if (!isNaN(gCount) && gCount >= 1 && gCount <= 4) {
            state.adults = gCount;
            state.children = 0;
          }
        }
        if (dom.qbApt && dom.estApt) {
          dom.estApt.value = dom.qbApt.value;
        }
        updateEstimator();
        var askEl = doc.getElementById("ask");
        if (askEl) {
          askEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    /* "Ask about the other flats" CTA -> scroll & focus notes */
    if (dom.otherFlatsCta) {
      dom.otherFlatsCta.addEventListener("click", function () {
        setTimeout(function () {
          if (dom.estNotes) dom.estNotes.focus({ preventScroll: true });
        }, 450);
      });
    }

    /* Estimator live listeners */
    if (dom.estIn) {
      dom.estIn.addEventListener("change", function () {
        handleArrivalChange(dom.estIn, dom.estOut);
        if (dom.qbIn) dom.qbIn.value = dom.estIn.value;
        if (dom.qbOut && dom.estOut) dom.qbOut.value = dom.estOut.value;
        updateEstimator();
      });
    }
    if (dom.estOut) {
      dom.estOut.addEventListener("change", function () {
        if (dom.qbOut) dom.qbOut.value = dom.estOut.value;
        updateEstimator();
      });
    }
    if (dom.estApt) {
      dom.estApt.addEventListener("change", function () {
        if (dom.qbApt) dom.qbApt.value = dom.estApt.value;
        updateEstimator();
      });
    }
    if (dom.estName) dom.estName.addEventListener("input", updateEstimator);
    if (dom.estNotes) dom.estNotes.addEventListener("input", updateEstimator);
    if (dom.btnCopy) dom.btnCopy.addEventListener("click", copyInquiryText);

    /* Portocolom Local Guide ARIA Tabs (Click + Keyboard Arrow/Home/End) */
    var tablist = doc.querySelector(".guide-tabs[role='tablist']");
    if (tablist) {
      var tabOrder = ["beaches", "trips", "markets"];
      tablist.addEventListener("click", function (e) {
        var tab = e.target.closest("[role='tab'][data-tab]");
        if (tab) setActiveGuideTab(tab.dataset.tab, false);
      });
      tablist.addEventListener("keydown", function (e) {
        var currentIdx = tabOrder.indexOf(state.activeTab);
        if (currentIdx === -1) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setActiveGuideTab(tabOrder[(currentIdx + 1) % tabOrder.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setActiveGuideTab(tabOrder[(currentIdx - 1 + tabOrder.length) % tabOrder.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          setActiveGuideTab(tabOrder[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          setActiveGuideTab(tabOrder[tabOrder.length - 1], true);
        }
      });
    }

    /* Lightbox controls, backdrop click, keyboard & touch swipe */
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

    /* Global keyboard shortcuts */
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
    dom.header = doc.getElementById("site-header");
    dom.menuBtn = doc.getElementById("mobile-menu-btn");
    dom.mobileDrawer = doc.getElementById("mobile-drawer");
    dom.drawerClose = doc.getElementById("mobile-drawer-close");

    dom.heroTitle = doc.getElementById("hero-title");
    dom.heroFacts = doc.getElementById("hero-facts");
    dom.quickBar = doc.getElementById("quick-bar");
    dom.qbIn = doc.getElementById("qb-in");
    dom.qbOut = doc.getElementById("qb-out");
    dom.qbGuests = doc.getElementById("qb-guests");
    dom.qbApt = doc.getElementById("qb-apt");

    dom.proximitySection = doc.getElementById("proximity-section");
    dom.proximityGrid = doc.getElementById("proximity-grid");
    dom.amenitiesGrid = doc.getElementById("amenities-grid");
    dom.aptStack = doc.getElementById("apt-stack");
    dom.otherFlatsCta = doc.getElementById("other-flats-cta");

    dom.seasonCards = doc.getElementById("season-cards");
    dom.rateMatrix = doc.getElementById("rate-matrix");
    dom.policyNotes = doc.getElementById("policy-notes");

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

    dom.beachChecklist = doc.getElementById("beach-checklist");
    dom.beachesList = doc.getElementById("beaches-list");
    dom.tripsList = doc.getElementById("trips-list");
    dom.marketWeek = doc.getElementById("market-week");
    dom.allMarketsList = doc.getElementById("all-markets-list");
    dom.faqList = doc.getElementById("faq-list");

    /* V2: Dual Map Toggle */
    dom.mapToggleGroup = doc.getElementById("map-toggle-group");
    dom.mapBtnIllustrated = doc.getElementById("map-btn-illustrated");
    dom.mapBtnInteractive = doc.getElementById("map-btn-interactive");
    dom.illustratedMapFrame = doc.getElementById("illustrated-map-frame");
    dom.interactiveMapWrap = doc.getElementById("interactive-map-wrap");
    dom.interactiveMap = doc.getElementById("interactive-map");
    dom.mapStatus = doc.getElementById("interactive-map-status");
    dom.mapCaptionInteractive = doc.getElementById("map-caption-interactive");

    /* V2: Trust, House Rules & Footer Links */
    dom.trustEyebrow = doc.getElementById("trust-eyebrow");
    dom.trustTitle = doc.getElementById("trust-title");
    dom.trustSubtitle = doc.getElementById("trust-subtitle");
    dom.trustPillars = doc.getElementById("trust-pillars");
    dom.rulesEyebrow = doc.getElementById("rules-eyebrow");
    dom.rulesTitle = doc.getElementById("rules-title");
    dom.rulesList = doc.getElementById("rules-list");
    dom.policyEyebrow = doc.getElementById("policy-eyebrow");
    dom.policyTitle = doc.getElementById("policy-title");
    dom.policyChecks = doc.getElementById("policy-checks");
    dom.verifiedEyebrow = doc.getElementById("verified-eyebrow");
    dom.verifiedText = doc.getElementById("verified-text");
    dom.verifiedGoogleBtn = doc.getElementById("verified-google-btn");
    dom.verifiedBookingBtn = doc.getElementById("verified-booking-btn");
    dom.verifiedGuideBtn = doc.getElementById("verified-guide-btn");
    dom.footerPagesTitle = doc.getElementById("footer-pages-title");
    dom.footerGuideLink = doc.getElementById("footer-guide-link");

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

    dom.mobileBar = doc.getElementById("mobile-book-bar");
  }

  function init() {
    cacheDom();

    /* Initialize cover photo indices from APTS metadata */
    for (var i = 0; i < APTS.length; i++) {
      state.aptPreviewIndex[APTS[i].n] = getCoverIndex(APTS[i]);
    }

    /* Set minimum selectable date to today */
    var minDate = todayISO();
    if (dom.qbIn) dom.qbIn.min = minDate;
    if (dom.qbOut) dom.qbOut.min = minDate;
    if (dom.estIn) dom.estIn.min = minDate;
    if (dom.estOut) dom.estOut.min = minDate;

    bindEvents();
    setupObservers();
    updateHeaderScrolled();

    var initialLang = detectInitialLang();
    applyLanguage(initialLang, false);
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
