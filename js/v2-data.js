/* ==========================================================================
   Apartamentos Loremar — V2 Interactive Map, Trust, Apartment & Guide Data
   Portocolom, Mallorca (50 m from Cala Marçal)
   Exposed on window.LOREMAR_V2 for zero-build compatibility (http:// & file://)
   ========================================================================== */
(function (global) {
  "use strict";

  const MAP_POINTS = Object.freeze([
    Object.freeze({
      id: "loremar",
      lat: 39.4102,
      lng: 3.2591,
      kind: "home",
      dist: Object.freeze({
        en: "Carrer de la Gavina 21",
        es: "Carrer de la Gavina 21",
        de: "Carrer de la Gavina 21"
      }),
      name: Object.freeze({
        en: "Apartamentos Loremar",
        es: "Apartamentos Loremar",
        de: "Apartamentos Loremar"
      }),
      note: Object.freeze({
        en: "Quiet residential street just 50 metres above Cala Marçal beach, with free public parking right outside.",
        es: "Calle residencial tranquila a solo 50 metros de la playa de Cala Marçal, con aparcamiento público gratuito junto a la casa.",
        de: "Ruhige Wohnstraße nur 50 Meter oberhalb der Cala Marçal, mit kostenlosen öffentlichen Parkplätzen direkt am Haus."
      })
    }),
    Object.freeze({
      id: "calamarcal",
      lat: 39.4096,
      lng: 3.2584,
      kind: "beach",
      dist: Object.freeze({
        en: "50 m · 1 min walk",
        es: "50 m · 1 min a pie",
        de: "50 m · 1 Min. zu Fuß"
      }),
      name: Object.freeze({
        en: "Cala Marçal",
        es: "Cala Marçal",
        de: "Cala Marçal"
      }),
      note: Object.freeze({
        en: "Sheltered white-sand bay with shallow turquoise water, accessible wooden boardwalk, showers, loungers and chiringuito.",
        es: "Bahía resguardada de arena blanca y agua turquesa poco profunda, con pasarela de madera accesible, duchas, hamacas y chiringuito.",
        de: "Geschützte weiße Sandbucht mit flachem, türkisblauem Wasser, barrierefreiem Holzsteg, Duschen, Liegen und Chiringuito."
      })
    }),
    Object.freeze({
      id: "harbour",
      lat: 39.4209,
      lng: 3.2617,
      kind: "landmark",
      dist: Object.freeze({
        en: "3 km · 5 min drive",
        es: "3 km · 5 min en coche",
        de: "3 km · 5 Min. Fahrt"
      }),
      name: Object.freeze({
        en: "Portocolom Harbour",
        es: "Puerto de Portocolom",
        de: "Hafen von Portocolom"
      }),
      note: Object.freeze({
        en: "Mallorca's largest natural harbour, lined with traditional boathouses, waterfront promenade and year-round restaurants.",
        es: "El mayor puerto natural de Mallorca, con casetas de pescadores, paseo marítimo y restaurantes abiertos todo el año.",
        de: "Mallorcas größter Naturhafen mit historischen Bootshäusern, Uferpromenade und ganzjährig geöffneten Restaurants."
      })
    }),
    Object.freeze({
      id: "lighthouse",
      lat: 39.4139,
      lng: 3.2698,
      kind: "landmark",
      dist: Object.freeze({
        en: "2.5 km · 5 min drive",
        es: "2,5 km · 5 min en coche",
        de: "2,5 km · 5 Min. Fahrt"
      }),
      name: Object.freeze({
        en: "Faro de Portocolom",
        es: "Faro de Portocolom",
        de: "Leuchtturm von Portocolom"
      }),
      note: Object.freeze({
        en: "Iconic 19th-century striped lighthouse guarding the harbour entrance, overlooking the cliffs of Punta de ses Crestes.",
        es: "Icónico faro del siglo XIX a rayas blancas y negras que custodia la bocana del puerto sobre los acantilados de sa Punta.",
        de: "Markanter gestreifter Leuchtturm aus dem 19. Jahrhundert an der Hafeneinfahrt über den Klippen von Punta de ses Crestes."
      })
    }),
    Object.freeze({
      id: "sarenal",
      lat: 39.4167,
      lng: 3.2665,
      kind: "beach",
      dist: Object.freeze({
        en: "5 min drive",
        es: "5 min en coche",
        de: "5 Min. Fahrt"
      }),
      name: Object.freeze({
        en: "Playa s'Arenal",
        es: "Playa s'Arenal",
        de: "Playa s'Arenal"
      }),
      note: Object.freeze({
        en: "Wind-sheltered sandy cove along the lighthouse road with harbour views, parking beside the sand and a local following.",
        es: "Playa de arena resguardada camino del faro, con vistas al puerto, aparcamiento al lado y ambiente muy local.",
        de: "Windgeschützte Sandbucht Richtung Leuchtturm mit Blick auf den Hafen und Parkplätzen direkt neben dem Strand."
      })
    }),
    Object.freeze({
      id: "calasanau",
      lat: 39.3917,
      lng: 3.2498,
      kind: "beach",
      dist: Object.freeze({
        en: "10 min drive",
        es: "10 min en coche",
        de: "10 Min. Fahrt"
      }),
      name: Object.freeze({
        en: "Cala Sa Nau",
        es: "Cala Sa Nau",
        de: "Cala Sa Nau"
      }),
      note: Object.freeze({
        en: "Intimate emerald-water cove south of Portocolom framed by pine cliffs, with a lively beach bar—best arrived early in summer.",
        es: "Pequeña cala de aguas esmeralda al sur de Portocolom entre pinares y rocas, con chiringuito; ideal temprano en verano.",
        de: "Idyllische Bucht mit smaragdgrünem Wasser südlich von Portocolom zwischen Pinienfelsen und Chiringuito — im Sommer am besten früh da sein."
      })
    })
  ]);

  /* Verified guest reviews container & public review platform links.
     Only populate `items` with genuine, verified guest reviews. */
  const REVIEWS = Object.freeze({
    PLATFORMS: Object.freeze({
      googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Apartamentos+Loremar+Portocolom",
      bookingUrl: "https://www.booking.com/hotel/es/apartamentos-loremar.html"
    }),
    /*
      Expected item schema once verified guest quotes are added:
      {
        id: "review-01",
        author: "Guest first name",
        origin: { en: "City, Country", es: "Ciudad, País", de: "Stadt, Land" },
        date: "2026-07",
        unit: "loremar-1", // optional: "loremar-1" | "loremar-2" | "loremar-3"
        platform: "google", // "google" | "booking" | "direct"
        rating: 5,
        quote: {
          en: "...",
          es: "...",
          de: "..."
        }
      }
    */
    items: Object.freeze([])
  });

  const COPY = Object.freeze({
    /* ======================================================================
       ENGLISH (en)
       ====================================================================== */
    en: Object.freeze({
      aptPage: Object.freeze({
        viewDetails: "Full apartment details",
        backHome: "Back to Apartamentos Loremar",
        breadcrumbsHome: "Home",
        allApartments: "Apartments",
        licenseLabel: "Official Balearic Tourist Licence",
        specsHeading: "At a glance",
        amenitiesHeading: "Included in every stay",
        estimateEyebrow: "Direct Stay Estimator",
        estimateHeading: "Check rates & enquire for this apartment",
        otherUnitsEyebrow: "Also on the First Floor",
        otherUnitsTitle: "Compare our other apartments",
        shareBtn: "Share link",
        shareCopied: "Link copied",
        galleryHeading: "Complete photo gallery",
        guideLink: "Printable guest guide"
      }),
      mapToggle: Object.freeze({
        ariaLabel: "Switch map view",
        illustrated: "Illustrated map",
        interactive: "Interactive map",
        loading: "Loading interactive map of Portocolom…",
        openMaps: "Open in Google Maps",
        captionInteractive: "Tap any marker to explore distances from Carrer de la Gavina 21."
      }),
      trust: Object.freeze({
        eyebrow: "Direct & Transparent",
        title: "Book straight with our family, with everything clear from the start",
        subtitle: "No intermediaries, no hidden cleaning surcharges, and real Balearic tourist licences for every apartment.",
        pillars: Object.freeze([
          Object.freeze({
            num: "01",
            title: "Direct Family Booking",
            desc: "Speak straight with us via WhatsApp or email—zero OTA commissions and the same honest rate seven days a week."
          }),
          Object.freeze({
            num: "02",
            title: "Officially Licensed",
            desc: "Every first-floor unit holds a registered Balearic tourist licence (VT/586, VT/410, VT/585) in full compliance with local regulations."
          }),
          Object.freeze({
            num: "03",
            title: "Renovated in 2021",
            desc: "Modern kitchens and walk-in showers, Emma One mattresses with toppers, air conditioning, mosquito nets and fast fibre Wi-Fi."
          }),
          Object.freeze({
            num: "04",
            title: "50 m to Cala Marçal",
            desc: "Walk to the sand in under a minute with a neighbourhood restaurant next door, supermarket on foot and free street parking."
          })
        ]),
        rulesEyebrow: "House Information",
        rulesTitle: "Practical details & house rules",
        rules: Object.freeze([
          Object.freeze({
            label: "Check-in",
            value: "Typically from 15:00 — coordinated flexibly with your flight so you arrive without hurry."
          }),
          Object.freeze({
            label: "Check-out",
            value: "By 10:00 on departure day (ask us if you have a late flight and we will help whenever possible)."
          }),
          Object.freeze({
            label: "Occupancy & Children",
            value: "Maximum 4 guests per apartment. Children under 14 stay free; baby high chair available on request."
          }),
          Object.freeze({
            label: "House Atmosphere",
            value: "Quiet residential street near the bay; all apartments are non-smoking indoors."
          }),
          Object.freeze({
            label: "Parking",
            value: "Free public street parking right beside the house on Carrer de la Gavina and adjacent streets."
          }),
          Object.freeze({
            label: "Payment & Ecotasa",
            value: "Personal confirmation directly with us. Visa and Mastercard accepted; Balearic ecotasa is paid on arrival."
          })
        ]),
        policyEyebrow: "How Direct Booking Works",
        policyTitle: "Personal, transparent and commission-free",
        policyPoints: Object.freeze([
          "Send your preferred dates by WhatsApp or email—we reply personally to confirm availability.",
          "Zero portal mark-ups: the seasonal rate shown on this website is the rate you pay, weekdays and weekends alike.",
          "Flexible arrival coordination tailored to your Palma (PMI) flight, plus optional private airport transfers.",
          "Clear stay terms and payment details confirmed directly in writing before you travel."
        ]),
        verifiedEyebrow: "Independent Guest Profiles",
        verifiedText: "Read independent guest impressions on Google Maps or Booking.com—then enquire directly with us for the best rate.",
        googleBtn: "Google Maps",
        bookingBtn: "Booking.com",
        guideBtn: "Printable Guest Guide"
      }),
      guide: Object.freeze({
        pageTitle: "Guest Guide & Brochure | Apartamentos Loremar, Portocolom",
        metaDesc: "Printable guest guide and holiday brochure for Apartamentos Loremar in Portocolom, Mallorca: apartment specs, seasonal rates, Cala Marçal, nearby beaches, day trips and weekly markets.",
        eyebrow: "Portocolom · Mallorca · 50 m to Cala Marçal",
        title: "Apartamentos Loremar Guest Guide",
        subtitle: "Everything you need for a relaxed stay on Mallorca's east coast—apartments, year-round rates, favourite coves, weekly markets and arrival details in one printable dossier.",
        printBtn: "Print / Save PDF",
        backBtn: "Back to website",
        ratesTitle: "Year-Round Direct Rates (EUR / Night)",
        aptsTitle: "First-Floor Apartments",
        mapTitle: "Portocolom & Cala Marçal Orientation",
        beachesTitle: "Nearby Beaches & Coves",
        tripsTitle: "Recommended Day Trips",
        marketsTitle: "Weekly Markets Near Portocolom",
        arrivalEyebrow: "Before You Arrive",
        arrivalTitle: "Getting here & settling in",
        arrivalItems: Object.freeze([
          Object.freeze({
            title: "From Palma Airport (PMI)",
            desc: "Around 55 minutes by car via the Ma-19 and Felanitx. Prefer not to hire a car? Ask us to arrange a private airport transfer."
          }),
          Object.freeze({
            title: "Arrival & Key Handover",
            desc: "Head to Carrer de la Gavina 21, 07670 Portocolom. We coordinate check-in flexibly around your flight (typical from 15:00; check-out by 10:00)."
          }),
          Object.freeze({
            title: "Free Parking Beside the House",
            desc: "Public street parking right next to Loremar is completely free, with no meters or permits required."
          }),
          Object.freeze({
            title: "First-Day Essentials on Foot",
            desc: "Cala Marçal beach is 50 m down the road, a neighbourhood restaurant sits next door, and a local supermarket is an easy walk away."
          })
        ]),
        contactTitle: "Direct Family Contact",
        footerNote: "Apartamentos Loremar · Carrer de la Gavina 21, 07670 Portocolom, Mallorca · Licences VT/586, VT/410, VT/585 · www.loremar-mallorca.es"
      })
    }),

    /* ======================================================================
       SPANISH (es)
       ====================================================================== */
    es: Object.freeze({
      aptPage: Object.freeze({
        viewDetails: "Ver ficha completa",
        backHome: "Volver a Apartamentos Loremar",
        breadcrumbsHome: "Inicio",
        allApartments: "Apartamentos",
        licenseLabel: "Licencia turística oficial balear",
        specsHeading: "Resumen del apartamento",
        amenitiesHeading: "Incluido en tu estancia",
        estimateEyebrow: "Calculador Directo",
        estimateHeading: "Calcula tu estancia y consulta disponibilidad",
        otherUnitsEyebrow: "También en la Primera Planta",
        otherUnitsTitle: "Descubre los otros apartamentos",
        shareBtn: "Compartir enlace",
        shareCopied: "Enlace copiado",
        galleryHeading: "Galería fotográfica completa",
        guideLink: "Guía imprimible"
      }),
      mapToggle: Object.freeze({
        ariaLabel: "Cambiar vista del mapa",
        illustrated: "Mapa ilustrado",
        interactive: "Mapa interactivo",
        loading: "Cargando mapa interactivo de Portocolom…",
        openMaps: "Abrir en Google Maps",
        captionInteractive: "Pulsa cada marcador para ver las distancias desde Carrer de la Gavina 21."
      }),
      trust: Object.freeze({
        eyebrow: "Reserva Directa y Clara",
        title: "Trato directo con nuestra familia y condiciones claras desde el primer día",
        subtitle: "Sin intermediarios, sin suplementos ocultos y con licencias turísticas oficiales en regla.",
        pillars: Object.freeze([
          Object.freeze({
            num: "01",
            title: "Reserva Directa Familiar",
            desc: "Hablas directamente con nosotros por WhatsApp o correo electrónico, sin comisiones de portales y con el mismo precio toda la semana."
          }),
          Object.freeze({
            num: "02",
            title: "Licencias Oficiales",
            desc: "Cada apartamento de la primera planta dispone de licencia turística balear oficial (VT/586, VT/410 y VT/585)."
          }),
          Object.freeze({
            num: "03",
            title: "Renovados en 2021",
            desc: "Cocinas equipadas y baños modernos, colchones Emma One con topper, aire acondicionado, mosquiteras y fibra óptica."
          }),
          Object.freeze({
            num: "04",
            title: "A 50 m de Cala Marçal",
            desc: "Bajas a la arena en menos de un minuto, con restaurante al lado, supermercado a pie y aparcamiento gratuito en la calle."
          })
        ]),
        rulesEyebrow: "Información de la Casa",
        rulesTitle: "Detalles prácticos y normas de la casa",
        rules: Object.freeze([
          Object.freeze({
            label: "Check-in",
            value: "Habitualmente desde las 15:00 — lo coordinamos de forma flexible según la hora de tu vuelo."
          }),
          Object.freeze({
            label: "Check-out",
            value: "Hasta las 10:00 el día de salida (consúltanos si tu vuelo sale tarde y te ayudamos siempre que sea posible)."
          }),
          Object.freeze({
            label: "Capacidad y niños",
            value: "Máximo 4 personas por apartamento. Los niños menores de 14 años se alojan gratis; trona disponible bajo petición."
          }),
          Object.freeze({
            label: "Ambiente de la casa",
            value: "Calle residencial tranquila junto a la cala; no está permitido fumar en el interior de los apartamentos."
          }),
          Object.freeze({
            label: "Aparcamiento",
            value: "Aparcamiento público gratuito junto a la casa, en Carrer de la Gavina y las calles colindantes."
          }),
          Object.freeze({
            label: "Confirmación y ecotasa",
            value: "Confirmación personal directa con nosotros. Aceptamos Visa y Mastercard; la ecotasa balear se abona a la llegada."
          })
        ]),
        policyEyebrow: "Cómo Funciona la Reserva Directa",
        policyTitle: "Personal, transparente y sin comisiones",
        policyPoints: Object.freeze([
          "Envíanos tus fechas por WhatsApp o correo electrónico y te confirmamos disponibilidad personalmente.",
          "Sin recargos de intermediarios: la tarifa de temporada publicada aquí es el precio real entre semana y en fin de semana.",
          "Coordinamos la entrega de llaves con tu llegada al aeropuerto de Palma (PMI) y, si quieres, organizamos traslado privado.",
          "Todas las condiciones de estancia y pago quedan claras por escrito antes de tu viaje."
        ]),
        verifiedEyebrow: "Perfiles Verificados",
        verifiedText: "Consulta valoraciones independientes de viajeros en Google Maps o Booking.com y pregúntanos directamente por tus fechas.",
        googleBtn: "Google Maps",
        bookingBtn: "Booking.com",
        guideBtn: "Guía Imprimible"
      }),
      guide: Object.freeze({
        pageTitle: "Guía del Huésped y Folleto | Apartamentos Loremar, Portocolom",
        metaDesc: "Guía imprimible de Apartamentos Loremar en Portocolom, Mallorca: apartamentos, tarifas anuales, Cala Marçal, playas cercanas, excursiones, mercados semanales y consejos de llegada.",
        eyebrow: "Portocolom · Mallorca · A 50 m de Cala Marçal",
        title: "Guía del Huésped de Apartamentos Loremar",
        subtitle: "Todo lo necesario para disfrutar del levante mallorquín sin prisas: apartamentos, tarifas por temporada, calas favoritas, mercados semanales y datos de llegada en un dossier listo para imprimir.",
        printBtn: "Imprimir / Guardar PDF",
        backBtn: "Volver a la web",
        ratesTitle: "Tarifas Directas Todo el Año (EUR / Noche)",
        aptsTitle: "Apartamentos de la Primera Planta",
        mapTitle: "Orientación en Portocolom y Cala Marçal",
        beachesTitle: "Playas y Calas Cercanas",
        tripsTitle: "Excursiones Recomendadas",
        marketsTitle: "Mercados Semanales Cerca de Portocolom",
        arrivalEyebrow: "Antes de Llegar",
        arrivalTitle: "Cómo llegar y primeros pasos",
        arrivalItems: Object.freeze([
          Object.freeze({
            title: "Desde el Aeropuerto de Palma (PMI)",
            desc: "Unos 55 minutos en coche por la Ma-19 pasando por Felanitx. Si prefieres no conducir, podemos organizar un traslado privado."
          }),
          Object.freeze({
            title: "Llegada y entrega de llaves",
            desc: "Nos encontrarás en Carrer de la Gavina 21, 07670 Portocolom. Coordinamos el check-in según tu vuelo (habitual desde las 15:00; check-out hasta las 10:00)."
          }),
          Object.freeze({
            title: "Aparcamiento gratuito al lado",
            desc: "Hay plazas públicas gratuitas en la calle justo junto a la casa, sin parquímetros ni reservas previas."
          }),
          Object.freeze({
            title: "Todo a mano el primer día",
            desc: "Cala Marçal está a 50 metros bajando la calle, tienes un restaurante estupendo justo al lado y supermercado a un paseo corto."
          })
        ]),
        contactTitle: "Contacto Directo Familiar",
        footerNote: "Apartamentos Loremar · Carrer de la Gavina 21, 07670 Portocolom, Mallorca · Licencias VT/586, VT/410, VT/585 · www.loremar-mallorca.es"
      })
    }),

    /* ======================================================================
       GERMAN (de)
       ====================================================================== */
    de: Object.freeze({
      aptPage: Object.freeze({
        viewDetails: "Alle Wohnungsdetails",
        backHome: "Zurück zu Apartamentos Loremar",
        breadcrumbsHome: "Startseite",
        allApartments: "Apartments",
        licenseLabel: "Offizielle balearische Touristenlizenz",
        specsHeading: "Auf einen Blick",
        amenitiesHeading: "Bei jedem Aufenthalt inklusive",
        estimateEyebrow: "Direkter Preisrechner",
        estimateHeading: "Preis berechnen & dieses Apartment anfragen",
        otherUnitsEyebrow: "Ebenfalls im 1. Obergeschoss",
        otherUnitsTitle: "Unsere weiteren Apartments entdecken",
        shareBtn: "Link teilen",
        shareCopied: "Link kopiert",
        galleryHeading: "Vollständige Fotogalerie",
        guideLink: "Gäste-Guide drucken"
      }),
      mapToggle: Object.freeze({
        ariaLabel: "Kartenansicht wechseln",
        illustrated: "Illustrierte Karte",
        interactive: "Interaktive Karte",
        loading: "Interaktive Karte von Portocolom wird geladen…",
        openMaps: "In Google Maps öffnen",
        captionInteractive: "Tippen Sie auf einen Marker, um Entfernungen ab der Carrer de la Gavina 21 zu entdecken."
      }),
      trust: Object.freeze({
        eyebrow: "Direkt & Transparent",
        title: "Direkt bei unserer Familie anfragen — fair und ohne Umwege",
        subtitle: "Keine Portalgebühren, keine versteckten Nebenkosten und offizielle balearische Touristenlizenzen für jede Wohnung.",
        pillars: Object.freeze([
          Object.freeze({
            num: "01",
            title: "Familiäre Direktbuchung",
            desc: "Sie sprechen per WhatsApp oder E-Mail direkt mit uns — ohne Vermittlungsgebühren und werktags wie am Wochenende zum selben Preis."
          }),
          Object.freeze({
            num: "02",
            title: "Offiziell lizenziert",
            desc: "Alle drei Apartments im 1. Stock verfügen über gültige balearische Touristenlizenzen (VT/586, VT/410 und VT/585)."
          }),
          Object.freeze({
            num: "03",
            title: "2021 komplett renoviert",
            desc: "Moderne Küchen und Bäder, Emma-One-Matratzen mit Topper, Klimaanlage, Mückengitter und schnelles Glasfaser-WLAN."
          }),
          Object.freeze({
            num: "04",
            title: "50 m zur Cala Marçal",
            desc: "In weniger als einer Minute am Sandstrand — mit Nachbarschaftsrestaurant nebenan, Supermarkt zu Fuß und kostenlosen Parkplätzen."
          })
        ]),
        rulesEyebrow: "Wissenswertes zum Haus",
        rulesTitle: "Praktische Hinweise & Hausregeln",
        rules: Object.freeze([
          Object.freeze({
            label: "Check-in",
            value: "In der Regel ab 15:00 Uhr — wir stimmen die Ankunft flexibel auf Ihre Flugzeit ab."
          }),
          Object.freeze({
            label: "Check-out",
            value: "Bis 10:00 Uhr am Abreisetag (bei einem späten Rückflug helfen wir nach Verfügbarkeit gerne weiter)."
          }),
          Object.freeze({
            label: "Belegung & Kinder",
            value: "Maximal 4 Gäste pro Apartment. Kinder unter 14 Jahren übernachten kostenlos; Hochstuhl auf Anfrage verfügbar."
          }),
          Object.freeze({
            label: "Ruhe & Nichtraucher",
            value: "Ruhige Wohnstraße nahe der Bucht; in allen Innenräumen der Apartments gilt Rauchverbot."
          }),
          Object.freeze({
            label: "Parken",
            value: "Kostenlose öffentliche Straßenparkplätze direkt am Haus in der Carrer de la Gavina und den Nebenstraßen."
          }),
          Object.freeze({
            label: "Bestätigung & Ecotasa",
            value: "Persönliche Bestätigung direkt durch uns. Visa & Mastercard akzeptiert; die balearische Ecotasa wird bei Anreise gezahlt."
          })
        ]),
        policyEyebrow: "So funktioniert die Direktbuchung",
        policyTitle: "Persönlich, transparent und provisionsfrei",
        policyPoints: Object.freeze([
          "Schreiben Sie uns Ihre Wunschdaten per WhatsApp oder E-Mail — wir prüfen die Verfügbarkeit und antworten persönlich.",
          "Keine Portalaufschläge: Die hier veröffentlichten Saisonpreise gelten direkt, an Wochentagen genauso wie am Wochenende.",
          "Flexible Schlüsselübergabe abgestimmt auf Ihren Flug nach Palma (PMI), auf Wunsch mit privatem Flughafentransfer.",
          "Alle Konditionen zu Aufenthalt und Zahlung erhalten Sie vor Reiseantritt klar und schriftlich."
        ]),
        verifiedEyebrow: "Unabhängige Bewertungsprofile",
        verifiedText: "Lesen Sie unabhängige Gästestimmen bei Google Maps oder Booking.com — und fragen Sie für den Direktpreis einfach bei uns an.",
        googleBtn: "Google Maps",
        bookingBtn: "Booking.com",
        guideBtn: "Druckbarer Gäste-Guide"
      }),
      guide: Object.freeze({
        pageTitle: "Gäste-Guide & Broschüre | Apartamentos Loremar, Portocolom",
        metaDesc: "Druckbarer Gäste-Guide für Apartamentos Loremar in Portocolom, Mallorca: Wohnungen, Saisonpreise, Cala Marçal, Buchten, Ausflüge, Wochenmärkte und Anreisetipps.",
        eyebrow: "Portocolom · Mallorca · 50 m zur Cala Marçal",
        title: "Apartamentos Loremar Gäste-Guide",
        subtitle: "Alles für entspannte Tage an Mallorcas Ostküste — unsere Apartments, transparente Jahrespreise, Lieblingsbuchten, Wochenmärkte und Anreisetipps kompakt zum Ausdrucken.",
        printBtn: "Drucken / Als PDF speichern",
        backBtn: "Zurück zur Website",
        ratesTitle: "Transparente Direktpreise im Jahresverlauf (EUR / Nacht)",
        aptsTitle: "Apartments im 1. Obergeschoss",
        mapTitle: "Orientierung in Portocolom & Cala Marçal",
        beachesTitle: "Strände & Buchten in der Nähe",
        tripsTitle: "Empfohlene Ausflüge",
        marketsTitle: "Wochenmärkte rund um Portocolom",
        arrivalEyebrow: "Vor Ihrer Anreise",
        arrivalTitle: "Anfahrt & entspanntes Ankommen",
        arrivalItems: Object.freeze([
          Object.freeze({
            title: "Vom Flughafen Palma (PMI)",
            desc: "Rund 55 Minuten mit dem Auto über die Ma-19 und Felanitx. Ohne Mietwagen? Auf Wunsch organisieren wir einen privaten Flughafentransfer."
          }),
          Object.freeze({
            title: "Ankunft & Schlüsselübergabe",
            desc: "Zieladresse ist die Carrer de la Gavina 21, 07670 Portocolom. Wir stimmen den Check-in flexibel auf Ihren Flug ab (üblich ab 15:00 Uhr; Check-out bis 10:00 Uhr)."
          }),
          Object.freeze({
            title: "Kostenloses Parken am Haus",
            desc: "Direkt an der Carrer de la Gavina und in den Seitenstraßen parken Sie öffentlich und völlig kostenfrei."
          }),
          Object.freeze({
            title: "Alles für den ersten Tag zu Fuß",
            desc: "Die Cala Marçal liegt 50 Meter die Straße hinunter, ein beliebtes Restaurant direkt nebenan und ein Supermarkt nur wenige Gehminuten entfernt."
          })
        ]),
        contactTitle: "Direkter Kontakt zur Familie",
        footerNote: "Apartamentos Loremar · Carrer de la Gavina 21, 07670 Portocolom, Mallorca · Lizenzen VT/586, VT/410, VT/585 · www.loremar-mallorca.es"
      })
    })
  });

  global.LOREMAR_V2 = Object.freeze({
    MAP_POINTS: MAP_POINTS,
    COPY: COPY,
    REVIEWS: REVIEWS
  });
})(window);
