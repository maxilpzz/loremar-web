/* ==========================================================================
   Apartamentos Loremar — Structured Property Data & Trilingual Editorial Copy
   Portocolom, Mallorca (50 m from Cala Marçal)
   Exposed on window.LOREMAR_DATA for zero-build compatibility (http:// & file://)
   ========================================================================== */
(function (global) {
  "use strict";

  const CONTACT = {
    brandName: "Apartamentos Loremar",
    phone: "+34 601 98 39 70",
    phoneRaw: "+34601983970",
    whatsappNumber: "34601983970",
    whatsappUrl: "https://wa.me/34601983970",
    email: "info@loremar-mallorca.es",
    website: "https://www.loremar-mallorca.es",
    address: {
      street: "Carrer de la Gavina 21",
      postalCode: "07670",
      locality: "Portocolom",
      municipality: "Felanitx",
      region: "Illes Balears",
      island: "Mallorca",
      country: "España",
      countryCode: "ES",
      full: "Carrer de la Gavina 21, 07670 Portocolom, Mallorca"
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Carrer+de+la+Gavina+21+07670+Portocolom",
    coords: {
      lat: 39.4102,
      lng: 3.2591
    },
    licenses: ["VT/586", "VT/410", "VT/585"],
    payments: ["VISA", "Mastercard"],
    renovatedYear: 2021,
    totalApartments: 6,
    onlineApartments: 3
  };

  /* Real pricing & seasonal structure from the Loremar booking calendar */
  const SEASON = [0, 0, 0, 1, 1, 2, 3, 3, 2, 1, 0, 0]; // 0-indexed month (Jan..Dec) -> season index (0..3)
  const RATES = [
    [70, 90, 110, 125], // Group 0: Loremar 1 & 2 (EUR / night for 2 guests)
    [75, 95, 115, 130]  // Group 1: Loremar 3 (EUR / night for 2 guests)
  ];

  const PRICING_RULES = {
    currency: "EUR",
    baseGuests: 2,
    maxGuests: 4,
    extraAdultRate: 10,
    childFreeMaxAge: 13,
    adultMinAge: 14,
    ecotasa: {
      minAge: 16,
      firstNights: 8,
      rateFirst: 2,
      rateAfter: 1
    }
  };

  /* Real apartment inventory (1st floor online-bookable units) */
  const APTS = [
    {
      n: 1,
      id: "loremar-1",
      slug: "apt1",
      lic: "VT/586",
      m2: 60,
      g: 0,
      d: "d2",
      floor: 1,
      bedrooms: 2,
      bathrooms: 1,
      balconies: 3,
      maxGuests: 4,
      cover: 1,
      coverImg: "a1-1",
      imgs: [
        ["a1-1", "living"],
        ["a1-2", "twin"],
        ["a1-3", "double"],
        ["a1-4", "bath"],
        ["a1-5", "living"],
        ["a1-6", "dining"],
        ["a1-7", "kitchen"],
        ["a1-8", "bath"],
        ["a1-9", "balcony"],
        ["a1-10", "highchair"]
      ]
    },
    {
      n: 2,
      id: "loremar-2",
      slug: "apt2",
      lic: "VT/410",
      m2: 62,
      g: 0,
      d: "d0",
      floor: 1,
      bedrooms: 2,
      bathrooms: 1,
      balconies: 2,
      maxGuests: 4,
      cover: 2,
      coverImg: "a2-2",
      imgs: [
        ["a2-1", "living"],
        ["a2-2", "living"],
        ["a2-3", "living"],
        ["a2-4", "kitchen"],
        ["a2-5", "bath"],
        ["a2-6", "balcony"],
        ["a2-7", "double"],
        ["a2-8", "dining"],
        ["a2-9", "twin"],
        ["a2-10", "washer"]
      ]
    },
    {
      n: 3,
      id: "loremar-3",
      slug: "apt3",
      lic: "VT/585",
      m2: 72,
      g: 1,
      d: "d1",
      floor: 1,
      bedrooms: 2,
      bathrooms: 1,
      balconies: 2,
      maxGuests: 4,
      cover: 1,
      coverImg: "a3-1",
      imgs: [
        ["a3-1", "living"],
        ["a3-2", "living"],
        ["a3-3", "double"],
        ["a3-4", "balcony"],
        ["a3-5", "bath"],
        ["a3-6", "twin"],
        ["a3-7", "kitchen"],
        ["a3-8", "living"],
        ["a2-10", "washer"],
        ["a1-10", "highchair"]
      ]
    }
  ];

  /* Exact intrinsic image dimensions (width x height) to prevent layout shift */
  const SIZE = {
    "a1-1": [1200, 635],
    "a1-2": [1200, 635],
    "a1-3": [1200, 692],
    "a1-4": [675, 1200],
    "a1-5": [1200, 675],
    "a1-6": [1200, 675],
    "a1-7": [1200, 455],
    "a1-8": [1200, 464],
    "a1-9": [1200, 675],
    "a1-10": [900, 1200],
    "a2-1": [1200, 386],
    "a2-2": [1200, 675],
    "a2-3": [675, 1200],
    "a2-4": [1200, 911],
    "a2-5": [675, 1200],
    "a2-6": [1200, 675],
    "a2-7": [1200, 621],
    "a2-8": [1200, 675],
    "a2-9": [1200, 559],
    "a2-10": [900, 1200],
    "a3-1": [1200, 663],
    "a3-2": [1200, 675],
    "a3-3": [1200, 654],
    "a3-4": [1200, 675],
    "a3-5": [1200, 905],
    "a3-6": [1200, 667],
    "a3-7": [1200, 817],
    "a3-8": [1200, 675],
    "cala-marcal": [1160, 654],
    "house": [1600, 778],
    "sunrise": [1600, 1066],
    "harbour": [1600, 1113],
    "hosts": [1200, 900]
  };

  /* Trilingual Editorial Copy & Structured Content */
  const COPY = {
    /* ======================================================================
       ENGLISH (en)
       ====================================================================== */
    en: {
      langCode: "en",
      locale: "en-GB",
      currencyLocale: "en-IE",
      langName: "English",
      meta: {
        title: "Apartamentos Loremar | Holiday Apartments in Portocolom, Mallorca — 50 m from Cala Marçal",
        description: "Six family-run holiday apartments in Portocolom on Mallorca's east coast, just 50 metres from Cala Marçal beach. Renovated in 2021, balconies, fibre Wi-Fi, from €70/night. Book direct.",
        ogLocale: "en_GB"
      },
      nav: {
        apartments: "Apartments",
        prices: "Rates",
        beach: "Cala Marçal",
        area: "Portocolom",
        hosts: "Your Hosts",
        faq: "FAQ",
        book: "Check dates",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        skipToContent: "Skip to main content"
      },
      hero: {
        eyebrow: "Portocolom · East Coast of Mallorca · 50 m to Cala Marçal",
        title: "Fifty metres from the sand of Cala Marçal.",
        lead: "Six sun-lit holiday apartments on a quiet street in Portocolom. Renovated from floor to mattress in 2021, every flat with its own balcony, and cared for personally by our family.",
        facts: [
          { value: "60–72 m²", label: "two bedrooms" },
          { value: "Up to 4", label: "guests · kids <14 free" },
          { value: "From €70", label: "a night, low season" }
        ],
        primaryCta: "Check your dates",
        secondaryCta: "Explore the apartments",
        photoCaption: "Cala Marçal, Portocolom",
        quickBar: {
          arrival: "Arrival",
          departure: "Departure",
          guests: "Guests",
          apartment: "Apartment",
          cta: "Estimate stay"
        }
      },
      proximity: {
        ariaLabel: "Distances from Apartamentos Loremar",
        items: [
          { dist: "Next door", place: "Neighbourhood restaurant", key: false },
          { dist: "50 m", place: "Cala Marçal beach", key: true },
          { dist: "On foot", place: "Local supermarket", key: false },
          { dist: "3 km", place: "Portocolom harbour", key: false },
          { dist: "20 min", place: "Cala Romàntica", key: false },
          { dist: "25 min", place: "Campos market", key: false },
          { dist: "30 min", place: "Cap de ses Salines", key: false },
          { dist: "35 min", place: "Es Trenc", key: false }
        ]
      },
      house: {
        eyebrow: "The House",
        title: "Renovated in 2021, right down to the mattresses",
        lead: "Loremar is an intimate, whitewashed apartment house with just six flats—no reception queues, no resort noise, and the sea at the bottom of the street.",
        body: "We rebuilt the interiors in 2021 with fresh kitchens, walk-in shower rooms and calm, practical furnishings. A supermarket and a much-loved restaurant sit just steps away, while the historic fishing harbour and promenade of Portocolom are 3 km down the coastal road.",
        badge: "Renovated 2021 · 6 Flats · Family-Run",
        amenities: [
          {
            icon: "bed",
            title: "Restful sleep",
            desc: "Emma One mattresses with toppers and generous 1.80 m double beds."
          },
          {
            icon: "wind",
            title: "Cool summer nights",
            desc: "Air conditioning plus fitted mosquito nets in the bedrooms, so you can sleep with the window open."
          },
          {
            icon: "wifi",
            title: "Fibre internet",
            desc: "Fast, free fibre Wi-Fi throughout—reliable enough for video calls and remote work."
          },
          {
            icon: "kitchen",
            title: "Full kitchen & laundry",
            desc: "Full-size fridge, oven, dishwasher and your own washing machine in the flat."
          },
          {
            icon: "parking",
            title: "Easy parking",
            desc: "Free public parking spaces right beside the house on our quiet street."
          },
          {
            icon: "transfer",
            title: "On request",
            desc: "Mid-stay cleaning service and private Palma Airport (PMI) transfers arranged for you."
          }
        ]
      },
      apartments: {
        eyebrow: "Stay With Us",
        title: "Three first-floor apartments you can request online",
        intro: "All three flats share the bright first floor: a living room and separate kitchen that each open onto a balcony, a modern shower room, and two bedrooms—one with a 1.80 m double bed and one with two single beds that push together cleanly.",
        labels: {
          m2: "m²",
          floor1: "1st floor",
          beds: "1.80 m double + 2 singles",
          guests: "Up to 4 guests",
          from: "From",
          night: "/ night",
          photos: "photos",
          viewGallery: "Open photo gallery",
          selectForEstimate: "Estimate this apartment",
          license: "Licence",
          prev: "Previous photo",
          next: "Next photo",
          close: "Close gallery",
          photoOf: "of"
        },
        roomLabels: {
          living: "Living room",
          dining: "Dining area",
          kitchen: "Kitchen",
          bath: "Shower room",
          double: "Bedroom with 1.80 m double bed",
          twin: "Bedroom with two single beds",
          balcony: "Balcony",
          highchair: "High chair for little guests",
          washer: "Washing machine"
        },
        items: {
          1: {
            name: "Loremar 1",
            tagline: "Extra balcony off the second bedroom",
            desc: "A bright 60 m² flat where even the twin bedroom opens onto its own private balcony—ideal for couples or families who appreciate an extra corner of morning sun.",
            highlights: ["60 m²", "1st floor", "Balcony on 2nd bedroom", "1.80 m double + 2 singles"]
          },
          2: {
            name: "Loremar 2",
            tagline: "Classic layout with dual balconies",
            desc: "Our balanced 62 m² floor plan with balconies opening off both the living room and the kitchen, letting the sea breeze drift right through the apartment.",
            highlights: ["62 m²", "1st floor", "Living & kitchen balconies", "1.80 m double + 2 singles"]
          },
          3: {
            name: "Loremar 3",
            tagline: "Our most spacious first-floor apartment",
            desc: "At 72 m², Loremar 3 gives you the largest living room in the trio—extra breathing space for longer stays, unhurried dinners and rainy-day reading.",
            highlights: ["72 m²", "1st floor", "Largest living room", "1.80 m double + 2 singles"]
          }
        },
        otherFlats: {
          title: "Also in the house — three more flats by direct enquiry",
          text: "Alongside Loremar 1, 2 and 3, the house has a 2-room ground-floor apartment with its own private terrace, a fourth 3-room apartment with balcony, and our 3-bedroom attic apartment with a large balcony. Write to us directly and we will happily check dates for them.",
          cta: "Ask about the other flats"
        }
      },
      pricing: {
        eyebrow: "Transparent Direct Rates",
        title: "Nightly prices for two guests, all year round",
        intro: "No dynamic surges, no hidden weekend markups—the same honest rate every night of the week. Planning a longer winter or spring stay? Ask us for a tailored offer.",
        seasons: [
          {
            id: "low",
            name: "Low Season",
            months: "Nov – Mar",
            monthsShort: "Nov, Dec, Jan, Feb, Mar",
            desc: "Quiet coastal mornings, almond blossom in the valleys and gentle winter sun. Ideal for slow travel and remote work."
          },
          {
            id: "mid",
            name: "Mid Season",
            months: "Apr, May & Oct",
            monthsShort: "Apr, May, Oct",
            desc: "Warm days for coastal hikes, cycling and uncrowded swims in Cala Marçal while the harbour wakes up."
          },
          {
            id: "midHigh",
            name: "Early & Late Summer",
            months: "Jun & Sep",
            monthsShort: "Jun, Sep",
            desc: "Long Mediterranean evenings, bath-warm turquoise water and a relaxed village rhythm either side of peak summer."
          },
          {
            id: "peak",
            name: "Peak Summer",
            months: "Jul & Aug",
            monthsShort: "Jul, Aug",
            desc: "High summer on Mallorca's east coast—step out the door at sunrise and be in Cala Marçal in under a minute."
          }
        ],
        groups: ["Loremar 1 & 2 (60–62 m²)", "Loremar 3 (72 m²)"],
        tableCaption: "Nightly base rates in EUR for two guests by month",
        policies: [
          {
            lead: "+€10 / night",
            text: "for each additional adult, up to four guests per apartment."
          },
          {
            lead: "Children under 14 stay free.",
            text: "Guests aged 14 and over count as adults."
          },
          {
            lead: "Balearic tourist tax (ecotasa)",
            text: "is paid separately on arrival: €2 per person/night from age 16 for the first 8 nights, and €1/night from the 9th night."
          }
        ],
        estimator: {
          eyebrow: "Direct Request · No Booking Fees",
          title: "Estimate your stay & send a personal message",
          arrival: "Arrival",
          departure: "Departure",
          adults: "Adults (and children 14+)",
          children: "Children under 14",
          apartment: "Preferred apartment",
          anyApartment: "Any of the three (1, 2 or 3)",
          anyApartmentShort: "an apartment",
          name: "Your name",
          namePlaceholder: "e.g. Laura & Tom",
          notes: "Anything else? (flight times, high chair, other flats…)",
          notesPlaceholder: "Optional notes or questions for our family",
          estimatedLabel: "Estimated accommodation",
          fromPrefix: "From",
          nights: "nights",
          night1: "night",
          baseStay: "Base stay (2 guests)",
          extraAdultsLabel: "Extra adult supplement",
          ecotasaLabel: "Est. tourist tax (paid on arrival, 16+)",
          taxNote: "plus Balearic tourist tax",
          pickDates: "Choose your arrival and departure dates to calculate an instant estimate.",
          badDates: "Departure date must be after your arrival date.",
          tooMany: "Each apartment sleeps up to four guests. Travelling with a larger group? Ask us about two apartments together or the 3-bedroom attic flat.",
          previewLabel: "Your message preview",
          sendWa: "Send via WhatsApp",
          sendMail: "Send by Email",
          copy: "Copy text",
          copied: "Copied to clipboard",
          noBook: "This is a personal enquiry, not an automated booking. We reply directly and confirm availability.",
          buildMessage: function (o) {
            return (
              "Hello! I'd like to enquire about " + o.apt + " at Apartamentos Loremar.\n" +
              "Arrival: " + o.i + "\n" +
              "Departure: " + o.o + " (" + o.n + ")\n" +
              "Guests: " + o.a + " adult" + (o.a === 1 ? "" : "s") +
              (o.c ? ", " + o.c + " child" + (o.c === 1 ? "" : "ren") + " under 14" : "") +
              (o.est ? "\nWebsite estimate: " + o.est + " (excl. ecotasa)." : "") +
              (o.m ? "\n\n" + o.m : "") +
              (o.name ? "\n\nBest regards,\n" + o.name : "")
            );
          }
        }
      },
      beach: {
        eyebrow: "Your House Beach",
        title: "Cala Marçal is fifty metres from the front door",
        p1: "Fine white sand, luminous turquoise water and a deep natural inlet so sheltered that the sea stays gentle even when a breeze picks up offshore.",
        p2: "A level wooden walkway leads right down to the water's edge—effortless with a pushchair or wheelchair—making Cala Marçal an easy favourite for families and early-morning swimmers alike.",
        checklist: [
          "Public toilets and beach showers",
          "Sun loungers and parasols for hire",
          "Beachfront chiringuito for cold drinks and snacks",
          "Restaurants and cafés tucked around the bay",
          "Wooden boardwalk all the way to the water",
          "Shallow, sheltered water ideal for children"
        ]
      },
      area: {
        eyebrow: "Portocolom & East Mallorca",
        title: "A working fishing village that stays alive all year",
        p1: "Portocolom cradles the largest natural harbour in Mallorca, framed by boathouses, a striped 19th-century lighthouse and a waterfront promenade that glows at dusk. Local lore even claims Christopher Columbus was born here—giving the village its name.",
        p2: "It is a haven for travellers who love quiet coves, coastal trails and unhurried dining. Because locals live here year-round, several excellent restaurants remain open right through winter.",
        mapCard: {
          eyebrow: "Orientation",
          title: "Between Cala Marçal & the Old Harbour",
          subtitle: "Carrer de la Gavina 21 sits on the quiet headland right beside Cala Marçal, 3 km south of Portocolom's historic harbour promenade.",
          openMaps: "Open in Google Maps"
        },
        tabs: {
          beaches: "Beaches & Coves",
          trips: "Day Trips",
          markets: "Weekly Markets"
        },
        beaches: [
          { name: "s'Arenal", dist: "5 min", desc: "Towards the lighthouse. Sheltered from the wind, harbour views and parking right beside the sand—a true local favourite." },
          { name: "s'Algar", dist: "", desc: "No sand, just smooth limestone swimming ledges and scenic coastal paths where Mallorcans gather for sunset picnics." },
          { name: "Cala Sa Nau", dist: "", desc: "A jewel-box cove south towards Cala d'Or with crystal-clear water and a lively chiringuito. Best visited early in peak season." },
          { name: "Mondragó Nature Park", dist: "", desc: "S'Amarador, Cala Mondragó and Caló des Borgit linked by easy pine-shaded paths—also unforgettable as a boat excursion." },
          { name: "Cala Mitjana", dist: "", desc: "A secluded little inlet just beyond Cala Sa Nau, reached by a short footpath or from the water." },
          { name: "Cala Murada & Cala Domingo", dist: "", desc: "Wide, easy sandy coves just a short coastal drive north of Portocolom." }
        ],
        trips: [
          { name: "Santuari de Sant Salvador", dist: "", desc: "Hilltop monastery rising above Felanitx with sweeping 360-degree views across the island and out to sea." },
          { name: "Santanyí", dist: "", desc: "Golden sandstone town of galleries, cafés and one of Mallorca's finest markets every Wednesday and Saturday." },
          { name: "Cap de ses Salines", dist: "30 min", desc: "Walk right along the coast from the southern lighthouse and reach wild, untouched sand in 20–30 minutes." },
          { name: "Es Trenc", dist: "35 min", desc: "Mallorca's celebrated stretch of dune-backed turquoise water. Magical out of season—pair it with lunch in Colònia de Sant Jordi." },
          { name: "Coastal Walks", dist: "", desc: "Follow the sea along s'Algar, the cliffs of Cales de Mallorca, or the footpath from Cala Llombards to Caló des Moro." },
          { name: "Cap de Formentor", dist: "", desc: "Dramatic cliffs at the island's northern tip—worth a full day combined with Pollença's Sunday market." }
        ],
        markets: {
          daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          nearby: [
            [],
            ["Portocolom (9–16 h, Carrer de la Marina)"],
            ["Santanyí"],
            ["Campos (incl. local crafts)"],
            [],
            ["Santanyí (the big one)", "Campos", "Portocolom"],
            ["Felanitx (large market)"]
          ],
          note: "Markets closest to Portocolom, day by day. In smaller villages a market can be just a handful of stalls—ask us before you set off and we will tell you if it is worth the drive.",
          allSummary: "Full Mallorca weekly market directory (all 7 days)",
          all: [
            ["Mondays", "Caimari, Cala Millor, Calvià, Lloret de Vistalegre, Manacor, Mancor de la Vall, Montuïri."],
            ["Tuesdays", "Alcúdia, Alqueria Blanca, Artà, Campanet, Llubí, Peguera, Pina, Porreres, Portocolom, Santa Margalida, Palma: Plaça Bisbe Berenguer de Palou and Plaça dels Patins (organic)."],
            ["Wednesdays", "Andratx, Arenal, Sa Cabana, Capdepera, Cas Concos, Deià, Petra, Port de Pollença, Sa Ràpita, Santanyí, Selva, Sencelles, Sineu, Vilafranca, Coll d'en Rabassa (Calle Cardenal Rosell)."],
            ["Thursdays", "Arenal, Ariany, Campos (also crafts), Consell, Inca, Pòrtol, Port de Sóller, Sant Joan, Sant Llorenç (gastro market), Ses Salines, university campus (organic, 10:30–14:30)."],
            ["Fridays", "Algaida, Binissalem, Can Picafort, Llucmajor (also organic), Maria de la Salut, Son Ferrer, Son Servera, Son Carrió."],
            ["Saturdays", "Alaró, Biniali, Búger, Bunyola, Cala Rajada, Sineu (flea market, 10–14), Campanet, Campos, Colònia de Sant Pere, Costitx, Esporles, Lloseta, Palma (organic, Plaça Bisbe Berenguer de Palou, 8–14), Portocolom, Santa Eugènia, Santa Margalida, Santa Ponça, Santanyí (also crafts and clothes), Sóller, Son Ferriol."],
            ["Sundays", "Lluc monastery (crafts, 10–14), Alcúdia, Felanitx, Llucmajor, Muro, Pollença, Porto Cristo, Sa Pobla, Santa Maria (also organic), Valldemossa, Marratxí industrial park (organic, 9–14)."]
          ]
        }
      },
      hosts: {
        eyebrow: "Family-Run Hospitality",
        title: "Hallo, Ciao y Hola!",
        p1: "Loremar is cared for directly by our family. From your first message to the day you hand back the keys, you speak with us—not a call centre.",
        p2: "While you are here, we are always a quick WhatsApp away: whether something in the flat needs attention, or you simply want to know which cala is glassy calm today, where to book a harbour table, or which village market is worth the drive.",
        phoneLabel: "Phone & WhatsApp",
        emailLabel: "Email",
        addressLabel: "Address",
        directionsLabel: "View on Google Maps"
      },
      faq: {
        eyebrow: "Practical Details",
        title: "Frequently asked questions",
        subtitle: "Everything guests usually ask before packing for Portocolom.",
        items: [
          {
            q: "How far is Apartamentos Loremar from Cala Marçal, and is the beach accessible?",
            a: "Cala Marçal is just 50 metres down our quiet street—less than a minute on foot. The bay is well sheltered with gentle, shallow turquoise water, and a wooden boardwalk runs right down to the shoreline, making access easy with a pushchair or wheelchair. Showers, toilets, loungers, a chiringuito and restaurants are all right by the bay."
          },
          {
            q: "What is included in the nightly rate, and how does the Balearic ecotasa work?",
            a: "Our nightly rates (€70–€130 depending on season and apartment) cover two guests, high-speed fibre Wi-Fi, air conditioning, bed linen, towels, a full kitchen and an in-flat washing machine—with the same price on weekdays and weekends. Extra adults are €10/night (up to 4 guests) and children under 14 stay free. The Balearic sustainable tourism tax (ecotasa) is paid separately on arrival: €2 per person per night for guests aged 16+ during the first 8 nights, dropping to €1 per night from the 9th night onwards."
          },
          {
            q: "How do direct bookings, check-in and check-out work?",
            a: "When you send your dates by WhatsApp or email, our family replies personally to confirm availability and send your direct booking details—with zero portal commission. We coordinate your arrival and check-in directly based on your flight or ferry schedule so everything is smooth when you reach Carrer de la Gavina 21. We accept Visa and Mastercard."
          },
          {
            q: "Are the apartments suitable for families with babies or young children?",
            a: "Very much so. Children under 14 stay completely free, a high chair is available for little guests, and each apartment has two separate bedrooms (a 1.80 m double plus two single beds that can stay separate or push together), a full kitchen with oven and dishwasher, and a washing machine. Sheltered, sandy Cala Marçal is 50 metres away."
          },
          {
            q: "Is parking available, and how do we get there from Palma Airport (PMI)?",
            a: "Free public parking is available right next to the house along Carrer de la Gavina and neighbouring streets. From Palma de Mallorca Airport (PMI), it is an easy drive of around 55 minutes via the Ma-19 and Felanitx. Prefer not to rent a car? We are happy to arrange a private airport transfer on request."
          },
          {
            q: "Is Loremar a good base for remote work or winter long stays?",
            a: "Yes—our fast, free fibre Wi-Fi comfortably handles video calls, the street is peaceful, and every apartment offers bright indoor dining space plus private balconies. Portocolom is a real year-round fishing village where several local restaurants stay open through winter, and we offer special rates for extended low-season stays (November to March, base rates from €70/night)."
          },
          {
            q: "What about the other three apartments in the house?",
            a: "Loremar has six holiday apartments in total. In addition to Loremar 1, 2 and 3 on the first floor (licences VT/586, VT/410 and VT/585), the house also includes a 2-room ground-floor apartment with its own private terrace, a fourth 3-room apartment with a balcony, and a 3-bedroom attic apartment with a large balcony. Just message us directly and we will check availability for any of them."
          }
        ]
      },
      footer: {
        tagline: "Family-run holiday apartments fifty metres from Cala Marçal, Portocolom.",
        addressTitle: "Address",
        contactTitle: "Direct Contact",
        paymentsTitle: "We Accept",
        licensesTitle: "Official Tourist Licences",
        copyright: "© Apartamentos Loremar · Portocolom, Mallorca"
      },
      mobileBar: {
        fromLabel: "From €70 / night",
        cta: "Check dates"
      },
      alts: {
        heroBeach: "Aerial view of Cala Marçal bay in Portocolom with luminous turquoise water and white sand",
        house: "Apartamentos Loremar house in warm afternoon light, white Mediterranean facade, balconies and palm tree",
        sunrise: "Golden sunrise over the calm Mediterranean sea off the coast of Portocolom",
        harbour: "Traditional fishing boats moored in front of historic waterside houses in Portocolom harbour",
        hosts: "Your Loremar hosts—a family couple with their young daughter—smiling on a Mallorcan beach"
      }
    },

    /* ======================================================================
       SPANISH (es)
       ====================================================================== */
    es: {
      langCode: "es",
      locale: "es-ES",
      currencyLocale: "es-ES",
      langName: "Español",
      meta: {
        title: "Apartamentos Loremar | Apartamentos vacacionales en Portocolom, Mallorca — a 50 m de Cala Marçal",
        description: "Seis apartamentos vacacionales familiares en Portocolom, costa este de Mallorca, a solo 50 metros de la playa de Cala Marçal. Renovados en 2021, balcón, fibra óptica, desde 70 €/noche.",
        ogLocale: "es_ES"
      },
      nav: {
        apartments: "Apartamentos",
        prices: "Tarifas",
        beach: "Cala Marçal",
        area: "Portocolom",
        hosts: "Anfitriones",
        faq: "Preguntas",
        book: "Consultar fechas",
        menuOpen: "Abrir menú de navegación",
        menuClose: "Cerrar menú de navegación",
        skipToContent: "Ir al contenido principal"
      },
      hero: {
        eyebrow: "Portocolom · Costa este de Mallorca · A 50 m de Cala Marçal",
        title: "A cincuenta metros de la arena de Cala Marçal.",
        lead: "Seis apartamentos luminosos en una calle tranquila de Portocolom. Renovados por completo en 2021, todos con balcón y cuidados personalmente por nuestra familia.",
        facts: [
          { value: "60–72 m²", label: "dos dormitorios" },
          { value: "Hasta 4", label: "huéspedes · niños <14 gratis" },
          { value: "Desde 70 €", label: "la noche, temporada baja" }
        ],
        primaryCta: "Consultar fechas",
        secondaryCta: "Ver los apartamentos",
        photoCaption: "Cala Marçal, Portocolom",
        quickBar: {
          arrival: "Llegada",
          departure: "Salida",
          guests: "Huéspedes",
          apartment: "Apartamento",
          cta: "Calcular estancia"
        }
      },
      proximity: {
        ariaLabel: "Distancias desde Apartamentos Loremar",
        items: [
          { dist: "Al lado", place: "Restaurante del barrio", key: false },
          { dist: "50 m", place: "Playa de Cala Marçal", key: true },
          { dist: "A pie", place: "Supermercado", key: false },
          { dist: "3 km", place: "Puerto de Portocolom", key: false },
          { dist: "20 min", place: "Cala Romàntica", key: false },
          { dist: "25 min", place: "Mercado de Campos", key: false },
          { dist: "30 min", place: "Cap de ses Salines", key: false },
          { dist: "35 min", place: "Es Trenc", key: false }
        ]
      },
      house: {
        eyebrow: "La Casa",
        title: "Renovados en 2021, hasta los colchones",
        lead: "Loremar es una casa pequeña y luminosa con solo seis apartamentos: sin colas de recepción, sin ruido de gran hotel y con el mar al final de la calle.",
        body: "En 2021 renovamos por completo cocinas, baños con ducha y mobiliario pensando en estancias cómodas y sin complicaciones. Tienes el supermercado y un restaurante muy querido a pocos pasos, y el paseo del puerto pesquero de Portocolom a 3 km.",
        badge: "Renovado en 2021 · 6 apartamentos · Trato familiar",
        amenities: [
          {
            icon: "bed",
            title: "Descanso de verdad",
            desc: "Colchones Emma One con topper y camas dobles amplias de 1,80 m."
          },
          {
            icon: "wind",
            title: "Noches frescas",
            desc: "Aire acondicionado y mosquiteras en los dormitorios para dormir con la ventana abierta."
          },
          {
            icon: "wifi",
            title: "Fibra óptica",
            desc: "Wi-Fi rápido y gratuito en todo el apartamento, ideal también para teletrabajar."
          },
          {
            icon: "kitchen",
            title: "Cocina completa y lavadora",
            desc: "Nevera grande, horno, lavavajillas y lavadora propia para sentirte como en casa."
          },
          {
            icon: "parking",
            title: "Aparcamiento sencillo",
            desc: "Aparcamiento público gratuito justo junto a la casa, en una calle residencial tranquila."
          },
          {
            icon: "transfer",
            title: "Bajo petición",
            desc: "Servicio de limpieza adicional y traslado privado desde el aeropuerto de Palma (PMI)."
          }
        ]
      },
      apartments: {
        eyebrow: "Alojamiento",
        title: "Tres apartamentos en primera planta con consulta online",
        intro: "Los tres están en la primera planta y comparten una distribución práctica y luminosa: salón y cocina con salida a balcón, baño con ducha y dos dormitorios —uno con cama doble de 1,80 m y otro con dos camas individuales que se pueden juntar.",
        labels: {
          m2: "m²",
          floor1: "1.ª planta",
          beds: "Cama doble 1,80 m + 2 individuales",
          guests: "Hasta 4 huéspedes",
          from: "Desde",
          night: "/ noche",
          photos: "fotos",
          viewGallery: "Ver galería completa",
          selectForEstimate: "Calcular este apartamento",
          license: "Licencia",
          prev: "Foto anterior",
          next: "Foto siguiente",
          close: "Cerrar galería",
          photoOf: "de"
        },
        roomLabels: {
          living: "Salón",
          dining: "Comedor",
          kitchen: "Cocina",
          bath: "Baño con ducha",
          double: "Dormitorio con cama doble de 1,80 m",
          twin: "Dormitorio con dos camas individuales",
          balcony: "Balcón",
          highchair: "Trona para peques",
          washer: "Lavadora"
        },
        items: {
          1: {
            name: "Loremar 1",
            tagline: "El segundo dormitorio tiene su propio balcón",
            desc: "Un apartamento muy luminoso de 60 m² donde incluso el dormitorio de dos camas disfruta de balcón privado: perfecto para parejas o familias que valoran ese rincón extra de sol por la mañana.",
            highlights: ["60 m²", "1.ª planta", "Balcón en el 2.º dormitorio", "Cama 1,80 m + 2 individuales"]
          },
          2: {
            name: "Loremar 2",
            tagline: "Distribución clásica con doble balcón",
            desc: "Nuestros 62 m² más equilibrados, con balcones tanto en el salón como en la cocina para dejar correr la brisa marina de un extremo a otro.",
            highlights: ["62 m²", "1.ª planta", "Balcones en salón y cocina", "Cama 1,80 m + 2 individuales"]
          },
          3: {
            name: "Loremar 3",
            tagline: "El apartamento más amplio de la primera planta",
            desc: "Con 72 m² y el salón más espacioso de los tres, Loremar 3 ofrece un plus de desahogo muy agradecido para estancias largas, cenas sin prisa o viajes en familia.",
            highlights: ["72 m²", "1.ª planta", "Salón más amplio", "Cama 1,80 m + 2 individuales"]
          }
        },
        otherFlats: {
          title: "También en la casa — otros tres apartamentos bajo consulta directa",
          text: "Además de Loremar 1, 2 y 3, contamos con un apartamento de 2 habitaciones en planta baja con terraza propia, un cuarto apartamento de 3 habitaciones con balcón y el ático de tres dormitorios con un gran balcón. Escríbenos directamente y te confirmamos fechas.",
          cta: "Consultar por los otros apartamentos"
        }
      },
      pricing: {
        eyebrow: "Tarifas Directas Sin Intermediarios",
        title: "Precio por noche para dos personas, todo el año",
        intro: "El mismo precio de lunes a domingo, fines de semana incluidos y sin sorpresas. ¿Planeas una estancia larga en invierno o primavera? Pregúntanos por nuestras condiciones especiales.",
        seasons: [
          {
            id: "low",
            name: "Temporada baja",
            months: "Nov – Mar",
            monthsShort: "Nov, dic, ene, feb, mar",
            desc: "Mañanas tranquilas junto al mar, almendros en flor y sol suave de invierno. Ideal para teletrabajo y estancias largas."
          },
          {
            id: "mid",
            name: "Temporada media",
            months: "Abr, may y oct",
            monthsShort: "Abr, may, oct",
            desc: "Clima perfecto para caminar por la costa, descubrir pueblos cercanos y bañarse sin aglomeraciones en Cala Marçal."
          },
          {
            id: "midHigh",
            name: "Verano suave",
            months: "Jun y sep",
            monthsShort: "Jun, sep",
            desc: "Días largos, agua turquesa ya templada y el mejor equilibrio entre vida en el puerto y calma en la playa."
          },
          {
            id: "peak",
            name: "Temporada alta",
            months: "Jul y ago",
            monthsShort: "Jul, ago",
            desc: "Pleno verano mediterráneo en la costa este de Mallorca: baja en chanclas y llega a la arena en menos de un minuto."
          }
        ],
        groups: ["Loremar 1 y 2 (60–62 m²)", "Loremar 3 (72 m²)"],
        tableCaption: "Tarifas base por noche en euros para dos personas según mes",
        policies: [
          {
            lead: "+10 € / noche",
            text: "por cada adulto adicional, hasta un máximo de cuatro huéspedes."
          },
          {
            lead: "Niños menores de 14 años gratis.",
            text: "A partir de los 14 años cuentan como adultos."
          },
          {
            lead: "Tasa turística balear (ecotasa)",
            text: "no incluida en la tarifa: 2 € por persona y noche a partir de 16 años las 8 primeras noches, y 1 € desde la 9.ª noche. Se abona a la llegada."
          }
        ],
        estimator: {
          eyebrow: "Trato Directo · Sin Comisiones",
          title: "Calcula tu estancia y envíanos un mensaje",
          arrival: "Llegada",
          departure: "Salida",
          adults: "Adultos (y niños de 14+)",
          children: "Niños menores de 14",
          apartment: "Apartamento preferido",
          anyApartment: "Cualquiera de los tres (1, 2 o 3)",
          anyApartmentShort: "un apartamento",
          name: "Tu nombre",
          namePlaceholder: "p. ej. Marta y Carlos",
          notes: "¿Algún detalle más? (vuelo, trona, otros apartamentos…)",
          notesPlaceholder: "Notas o preguntas opcionales para nuestra familia",
          estimatedLabel: "Precio estimado del alojamiento",
          fromPrefix: "Desde",
          nights: "noches",
          night1: "noche",
          baseStay: "Estancia base (2 huéspedes)",
          extraAdultsLabel: "Suplemento adultos extra",
          ecotasaLabel: "Ecotasa estimada (pago a la llegada, 16+)",
          taxNote: "más tasa turística balear",
          pickDates: "Elige tus fechas de llegada y salida para ver el presupuesto orientativo al instante.",
          badDates: "La fecha de salida tiene que ser posterior a la de llegada.",
          tooMany: "Cada apartamento admite hasta cuatro personas. Si venís en grupo más grande, pregúntanos por dos apartamentos juntos o por el ático de tres dormitorios.",
          previewLabel: "Vista previa de tu mensaje",
          sendWa: "Enviar por WhatsApp",
          sendMail: "Enviar por Email",
          copy: "Copiar texto",
          copied: "Texto copiado",
          noBook: "Esto es una consulta personal, no una reserva automática. Te respondemos nosotros mismos confirmando disponibilidad.",
          buildMessage: function (o) {
            return (
              "¡Hola! Quería consultar disponibilidad para " + o.apt + " en Apartamentos Loremar.\n" +
              "Llegada: " + o.i + "\n" +
              "Salida: " + o.o + " (" + o.n + ")\n" +
              "Huéspedes: " + o.a + " adulto" + (o.a === 1 ? "" : "s") +
              (o.c ? ", " + o.c + " niño" + (o.c === 1 ? "" : "s") + " menor" + (o.c === 1 ? "" : "es") + " de 14" : "") +
              (o.est ? "\nEstimación de la web: " + o.est + " (sin ecotasa)." : "") +
              (o.m ? "\n\n" + o.m : "") +
              (o.name ? "\n\nUn saludo,\n" + o.name : "")
            );
          }
        }
      },
      beach: {
        eyebrow: "Tu Playa de Casa",
        title: "Cala Marçal está a cincuenta metros de la puerta",
        p1: "Arena blanca y fina, agua turquesa transparente y una bahía tan resguardada que el mar se mantiene calmo incluso en días de brisa.",
        p2: "Una pasarela de madera llega hasta casi la orilla —comodísima para carritos de bebé o sillas de ruedas—, por eso Cala Marçal es la favorita de las familias y de quienes disfrutan del primer baño al amanecer.",
        checklist: [
          "Aseos públicos y duchas en la playa",
          "Alquiler de hamacas y sombrillas",
          "Chiringuito a pie de arena para bebida y comida",
          "Más restaurantes y cafeterías rodeando la cala",
          "Pasarela de madera accesible hasta el agua",
          "Agua poco profunda y protegida del oleaje"
        ]
      },
      area: {
        eyebrow: "Portocolom y el Levante Mallorquín",
        title: "Un pueblo pesquero auténtico, vivo todo el año",
        p1: "Portocolom guarda el puerto natural más grande de Mallorca, con barcas tradicionales, su faro icónico y un paseo marítimo que cobra vida cada atardecer. Cuenta la leyenda que Cristóbal Colón nació aquí; de ahí el nombre del pueblo.",
        p2: "Es el lugar perfecto si buscas calma, naturaleza y buena mesa sin masificaciones. Como tiene vida local durante los doce meses, varios restaurantes estupendos siguen abiertos incluso en invierno.",
        mapCard: {
          eyebrow: "Ubicación",
          title: "Entre Cala Marçal y el Puerto Histórico",
          subtitle: "Carrer de la Gavina 21 se encuentra en una calle serena junto a Cala Marçal, a 3 km del paseo del puerto de Portocolom.",
          openMaps: "Abrir en Google Maps"
        },
        tabs: {
          beaches: "Playas y Calas",
          trips: "Excursiones",
          markets: "Mercados Semanales"
        },
        beaches: [
          { name: "s'Arenal", dist: "5 min", desc: "Camino del faro. Muy resguardada del viento, con vistas al puerto y aparcamiento al lado: la preferida de la gente del pueblo." },
          { name: "s'Algar", dist: "", desc: "Sin arena, pero con rincones de roca limpia para bañarse y paseos preciosos junto al mar donde muchos mallorquines cenan de picnic." },
          { name: "Cala Sa Nau", dist: "", desc: "Calita encantadora dirección Cala d'Or, de agua espectacular y buen chiringuito. Mejor ir temprano en julio y agosto." },
          { name: "Parque Natural de Mondragó", dist: "", desc: "S'Amarador, Cala Mondragó y Caló des Borgit unidos por senderos fáciles entre pinos. Preciosa también en excursión en barco." },
          { name: "Cala Mitjana", dist: "", desc: "Pequeño rincón virgen justo pasada Cala Sa Nau, accesible por un paseo corto a pie o por mar." },
          { name: "Cala Murada y Cala Domingo", dist: "", desc: "Calas de arena amplias al norte de Portocolom, a pocos minutos en coche." }
        ],
        trips: [
          { name: "Santuari de Sant Salvador", dist: "", desc: "Monasterio en lo alto de la montaña sobre Felanitx, con las vistas panorámicas más espectaculares de toda la comarca." },
          { name: "Santanyí", dist: "", desc: "Pueblo de piedra dorada lleno de galerías y cafés, con uno de los mejores mercados de la isla los miércoles y sábados." },
          { name: "Cap de ses Salines", dist: "30 min", desc: "Desde el faro, camina hacia la derecha pegado al mar: en 20–30 minutos llegas a playas completamente naturales." },
          { name: "Es Trenc", dist: "35 min", desc: "El gran arenal famoso de aguas turquesas. Inmejorable fuera de temporada alta; después acércate al puertito de Colònia de Sant Jordi." },
          { name: "Rutas por la costa", dist: "", desc: "Paseos junto a los acantilados de s'Algar, Cales de Mallorca o el camino de Cala Llombards hasta Caló des Moro." },
          { name: "Cap de Formentor", dist: "", desc: "El extremo norte de Mallorca. Merece la excursión de día completo combinada con el mercado dominical de Pollença." }
        ],
        markets: {
          daysShort: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
          nearby: [
            [],
            ["Portocolom (9–16 h, Carrer de la Marina)"],
            ["Santanyí"],
            ["Campos (con artesanía)"],
            [],
            ["Santanyí (el grande)", "Campos", "Portocolom"],
            ["Felanitx (mercado grande)"]
          ],
          note: "Mercados más cercanos a Portocolom, día a día. En algunos pueblos pequeños son solo unos pocos puestos; pregúntanos antes de salir y te decimos si merece la pena el viaje.",
          allSummary: "Todos los mercados semanales de Mallorca (lunes a domingo)",
          all: [
            ["Lunes", "Caimari, Cala Millor, Calvià, Lloret de Vistalegre, Manacor, Mancor de la Vall, Montuïri."],
            ["Martes", "Alcúdia, Alqueria Blanca, Artà, Campanet, Llubí, Peguera, Pina, Porreres, Portocolom, Santa Margalida, Palma: Plaça Bisbe Berenguer de Palou y Plaça dels Patins (ecológico)."],
            ["Miércoles", "Andratx, Arenal, Sa Cabana, Capdepera, Cas Concos, Deià, Petra, Port de Pollença, Sa Ràpita, Santanyí, Selva, Sencelles, Sineu, Vilafranca, Coll d'en Rabassa (calle Cardenal Rosell)."],
            ["Jueves", "Arenal, Ariany, Campos (también artesanía), Consell, Inca, Pòrtol, Port de Sóller, Sant Joan, Sant Llorenç (gastromercado), Ses Salines, campus universitario (ecológico, 10:30–14:30)."],
            ["Viernes", "Algaida, Binissalem, Can Picafort, Llucmajor (también ecológico), Maria de la Salut, Son Ferrer, Son Servera, Son Carrió."],
            ["Sábados", "Alaró, Biniali, Búger, Bunyola, Cala Rajada, Sineu (rastro, 10–14), Campanet, Campos, Colònia de Sant Pere, Costitx, Esporles, Lloseta, Palma (ecológico, Plaça Bisbe Berenguer de Palou, 8–14), Portocolom, Santa Eugènia, Santa Margalida, Santa Ponça, Santanyí (también artesanía y ropa), Sóller, Son Ferriol."],
            ["Domingos", "Monasterio de Lluc (artesanía, 10–14), Alcúdia, Felanitx, Llucmajor, Muro, Pollença, Porto Cristo, Sa Pobla, Santa Maria (también ecológico), Valldemossa, polígono de Marratxí (ecológico, 9–14)."]
          ]
        }
      },
      hosts: {
        eyebrow: "Hospitalidad Familiar",
        title: "Hallo, Ciao y Hola!",
        p1: "Apartamentos Loremar lo llevamos en familia. Desde tu primera consulta hasta el día de salida hablas directamente con nosotros, sin intermediarios ni centralitas.",
        p2: "Durante tu estancia estamos siempre a un mensaje: tanto si algo del apartamento necesita un repaso como si quieres saber qué cala está hoy como un plato, dónde cenar bien en el puerto o si merece la pena acercarse a un mercado.",
        phoneLabel: "Teléfono y WhatsApp",
        emailLabel: "Correo electrónico",
        addressLabel: "Dirección",
        directionsLabel: "Ver en Google Maps"
      },
      faq: {
        eyebrow: "Información Práctica",
        title: "Preguntas frecuentes",
        subtitle: "Las dudas habituales antes de organizar tu escapada a Portocolom.",
        items: [
          {
            q: "¿A qué distancia está Apartamentos Loremar de Cala Marçal y es accesible la playa?",
            a: "Cala Marçal está a solo 50 metros al final de nuestra calle, menos de un minuto andando. Es una bahía muy resguardada de agua poco profunda y arena blanca, y cuenta con pasarela de madera hasta el agua, por lo que resulta muy cómoda con carrito de bebé o silla de ruedas. Además dispone de duchas, aseos, hamacas, chiringuito y restaurantes."
          },
          {
            q: "¿Qué incluye el precio por noche y cómo funciona la ecotasa balear?",
            a: "La tarifa nocturna (entre 70 € y 130 € según temporada y apartamento) cubre la estancia de dos personas, Wi-Fi de fibra óptica, aire acondicionado, ropa de cama, toallas, cocina equipada y lavadora, con el mismo precio entre semana y en fin de semana. Cada adulto extra suma 10 €/noche (máximo 4 personas) y los niños menores de 14 años se alojan gratis. La tasa turística balear (ecotasa) se abona aparte a la llegada: 2 € por persona y noche a partir de 16 años durante las 8 primeras noches, y 1 € por noche a partir de la 9.ª."
          },
          {
            q: "¿Cómo funcionan las reservas directas, el check-in y el check-out?",
            a: "Al enviarnos tus fechas por WhatsApp o correo electrónico, te respondemos personalmente confirmando disponibilidad y condiciones sin comisiones de plataformas. Coordinamos contigo directamente la hora de llegada y el check-in según tu vuelo para recibirte con tranquilidad en Carrer de la Gavina 21. Aceptamos Visa y Mastercard."
          },
          {
            q: "¿Son adecuados los apartamentos para familias con niños o bebés?",
            a: "Sí, muchísimo. Los niños menores de 14 años se alojan gratis, disponemos de trona bajo petición y cada apartamento cuenta con dos dormitorios independientes (cama doble de 1,80 m y dos individuales que se pueden juntar), cocina completa con horno y lavavajillas, lavadora propia y la playa protegida de Cala Marçal a solo 50 metros."
          },
          {
            q: "¿Hay aparcamiento y cómo se llega desde el Aeropuerto de Palma (PMI)?",
            a: "Hay aparcamiento público gratuito justo junto a la casa y en las calles cercanas. Desde el Aeropuerto de Palma de Mallorca (PMI) el trayecto en coche dura unos 55 minutos por la Ma-19 vía Felanitx. Si prefieres no alquilar coche, podemos organizarte un traslado privado al aeropuerto bajo petición."
          },
          {
            q: "¿Sirven para teletrabajar o para una estancia larga en invierno?",
            a: "Por supuesto. Tenemos conexión de fibra óptica rápida y gratuita apta para videollamadas, un entorno residencial silencioso y salones luminosos con balcón. Portocolom mantiene varios restaurantes abiertos todo el año y ofrecemos tarifas especiales para estancias largas en temporada baja (de noviembre a marzo, desde 70 €/noche)."
          },
          {
            q: "¿Cómo son los otros tres apartamentos de la casa?",
            a: "Loremar tiene seis apartamentos en total. Además de Loremar 1, 2 y 3 en la primera planta (licencias VT/586, VT/410 y VT/585), en la casa hay un apartamento de 2 habitaciones en planta baja con terraza privada, un cuarto apartamento de 3 habitaciones con balcón y un ático de tres dormitorios con un gran balcón. Consúltanos directamente y revisamos sus fechas."
          }
        ]
      },
      footer: {
        tagline: "Apartamentos vacacionales familiares a cincuenta metros de Cala Marçal, Portocolom.",
        addressTitle: "Dirección",
        contactTitle: "Contacto directo",
        paymentsTitle: "Aceptamos",
        licensesTitle: "Licencias turísticas oficiales",
        copyright: "© Apartamentos Loremar · Portocolom, Mallorca"
      },
      mobileBar: {
        fromLabel: "Desde 70 € / noche",
        cta: "Consultar fechas"
      },
      alts: {
        heroBeach: "Vista aérea de la bahía de Cala Marçal en Portocolom con agua turquesa y playa de arena blanca",
        house: "Fachada blanca de Apartamentos Loremar con luz de tarde, balcones y una palmera",
        sunrise: "Amanecer dorado sobre el Mediterráneo en la costa de Portocolom",
        harbour: "Barcas tradicionales de pesca frente a las casas históricas del puerto de Portocolom",
        hosts: "Los anfitriones de Loremar, una pareja con su hija pequeña, sonriendo en una playa de Mallorca"
      }
    },

    /* ======================================================================
       GERMAN (de)
       ====================================================================== */
    de: {
      langCode: "de",
      locale: "de-DE",
      currencyLocale: "de-DE",
      langName: "Deutsch",
      meta: {
        title: "Apartamentos Loremar | Ferienwohnungen in Portocolom, Mallorca — 50 m zur Cala Marçal",
        description: "Sechs familiär geführte Ferienwohnungen in Portocolom an Mallorcas Ostküste, nur 50 Meter vom Strand Cala Marçal. 2021 renoviert, Balkon, Glasfaser-WLAN, ab 70 €/Nacht. Direkt buchen.",
        ogLocale: "de_DE"
      },
      nav: {
        apartments: "Wohnungen",
        prices: "Preise",
        beach: "Cala Marçal",
        area: "Portocolom",
        hosts: "Gastgeber",
        faq: "FAQ",
        book: "Termin anfragen",
        menuOpen: "Navigationsmenü öffnen",
        menuClose: "Navigationsmenü schließen",
        skipToContent: "Zum Hauptinhalt springen"
      },
      hero: {
        eyebrow: "Portocolom · Ostküste Mallorcas · 50 m bis zur Cala Marçal",
        title: "Fünfzig Meter bis zum Sand der Cala Marçal.",
        lead: "Sechs helle Ferienwohnungen in einer ruhigen Straße von Portocolom. 2021 von Grund auf renoviert, jede mit eigenem Balkon und persönlich von unserer Familie geführt.",
        facts: [
          { value: "60–72 m²", label: "zwei Schlafzimmer" },
          { value: "Bis 4", label: "Gäste · Kinder <14 gratis" },
          { value: "Ab 70 €", label: "pro Nacht, Nebensaison" }
        ],
        primaryCta: "Termin anfragen",
        secondaryCta: "Wohnungen ansehen",
        photoCaption: "Cala Marçal, Portocolom",
        quickBar: {
          arrival: "Anreise",
          departure: "Abreise",
          guests: "Gäste",
          apartment: "Wohnung",
          cta: "Preis berechnen"
        }
      },
      proximity: {
        ariaLabel: "Entfernungen ab Apartamentos Loremar",
        items: [
          { dist: "Nebenan", place: "Beliebtes Restaurant", key: false },
          { dist: "50 m", place: "Strand Cala Marçal", key: true },
          { dist: "Zu Fuß", place: "Supermarkt", key: false },
          { dist: "3 km", place: "Hafen Portocolom", key: false },
          { dist: "20 Min", place: "Cala Romàntica", key: false },
          { dist: "25 Min", place: "Markt Campos", key: false },
          { dist: "30 Min", place: "Cap de ses Salines", key: false },
          { dist: "35 Min", place: "Es Trenc", key: false }
        ]
      },
      house: {
        eyebrow: "Das Haus",
        title: "2021 renoviert, bis hin zu den Matratzen",
        lead: "Loremar ist ein kleines, weiß getünchtes Haus mit nur sechs Wohnungen — ohne Hoteltrubel, ohne Rezeptionsschlangen und mit dem Meer am Ende der Straße.",
        body: "2021 haben wir Küchen, Duschbäder und Einrichtung komplett erneuert. Ein Supermarkt und ein beliebtes Restaurant liegen nur wenige Schritte entfernt, und die historische Hafenpromenade von Portocolom erreichen Sie nach 3 km.",
        badge: "Renoviert 2021 · 6 Wohnungen · Familiengeführt",
        amenities: [
          {
            icon: "bed",
            title: "Erholsam schlafen",
            desc: "Emma-One-Matratzen mit Toppern und großzügige 1,80-m-Doppelbetten."
          },
          {
            icon: "wind",
            title: "Kühle Sommernächte",
            desc: "Klimaanlage sowie feste Moskitonetze in den Schlafzimmern, damit das Fenster offen bleiben kann."
          },
          {
            icon: "wifi",
            title: "Glasfaser-Internet",
            desc: "Schnelles, kostenloses WLAN im ganzen Apartment — stabil genug auch zum Arbeiten."
          },
          {
            icon: "kitchen",
            title: "Voll ausgestattete Küche",
            desc: "Großer Kühlschrank, Backofen, Spülmaschine und eine eigene Waschmaschine in der Wohnung."
          },
          {
            icon: "parking",
            title: "Entspannt parken",
            desc: "Kostenlose öffentliche Parkplätze direkt beim Haus in unserer ruhigen Straße."
          },
          {
            icon: "transfer",
            title: "Auf Wunsch",
            desc: "Zwischenreinigung sowie privater Flughafentransfer ab Palma (PMI) auf Anfrage."
          }
        ]
      },
      apartments: {
        eyebrow: "Wohnen bei uns",
        title: "Drei Wohnungen im 1. Stock, direkt online anfragbar",
        intro: "Alle drei Apartments liegen im hellen ersten Obergeschoss: Wohnzimmer und separate Küche führen jeweils auf einen Balkon, dazu gehören ein modernes Duschbad und zwei Schlafzimmer — eines mit 1,80-m-Doppelbett, eines mit zwei Einzelbetten, die sich nahtlos zusammenschieben lassen.",
        labels: {
          m2: "m²",
          floor1: "1. Stock",
          beds: "1,80-m-Doppelbett + 2 Einzelbetten",
          guests: "Bis 4 Gäste",
          from: "Ab",
          night: "/ Nacht",
          photos: "Fotos",
          viewGallery: "Fotogalerie öffnen",
          selectForEstimate: "Diese Wohnung berechnen",
          license: "Lizenz",
          prev: "Vorheriges Foto",
          next: "Nächstes Foto",
          close: "Galerie schließen",
          photoOf: "von"
        },
        roomLabels: {
          living: "Wohnzimmer",
          dining: "Essbereich",
          kitchen: "Küche",
          bath: "Duschbad",
          double: "Schlafzimmer mit 1,80-m-Doppelbett",
          twin: "Schlafzimmer mit zwei Einzelbetten",
          balcony: "Balkon",
          highchair: "Hochstuhl für kleine Gäste",
          washer: "Waschmaschine"
        },
        items: {
          1: {
            name: "Loremar 1",
            tagline: "Eigener Balkon am zweiten Schlafzimmer",
            desc: "Eine freundliche 60-m²-Wohnung, bei der sogar das zweite Schlafzimmer über einen eigenen Balkon verfügt — wunderbar für Paare oder Familien, die eine extra Portion Morgensonne schätzen.",
            highlights: ["60 m²", "1. Stock", "Balkon am 2. Schlafzimmer", "1,80-m-Bett + 2 Einzelbetten"]
          },
          2: {
            name: "Loremar 2",
            tagline: "Klassischer Grundriss mit zwei Balkonen",
            desc: "Unser ausgewogener 62-m²-Grundriss mit Balkonen an Wohnzimmer und Küche, durch die an warmen Tagen angenehm die Meeresbrise zieht.",
            highlights: ["62 m²", "1. Stock", "Balkone an Wohnzimmer & Küche", "1,80-m-Bett + 2 Einzelbetten"]
          },
          3: {
            name: "Loremar 3",
            tagline: "Unsere geräumigste Wohnung im 1. Stock",
            desc: "Mit 72 m² bietet Loremar 3 das größte Wohnzimmer des Trios — extra viel Platz für längere Aufenthalte, entspannte Abende und Urlaub mit der ganzen Familie.",
            highlights: ["72 m²", "1. Stock", "Größtes Wohnzimmer", "1,80-m-Bett + 2 Einzelbetten"]
          }
        },
        otherFlats: {
          title: "Außerdem im Haus — drei weitere Wohnungen auf direkte Anfrage",
          text: "Neben Loremar 1, 2 und 3 gibt es im Haus eine 2-Zimmer-Wohnung im Erdgeschoss mit eigener Terrasse, eine vierte 3-Zimmer-Wohnung mit Balkon sowie die Dachwohnung mit drei Schlafzimmern und großem Balkon. Schreiben Sie uns einfach direkt für diese Termine.",
          cta: "Nach den weiteren Wohnungen fragen"
        }
      },
      pricing: {
        eyebrow: "Transparente Direktpreise",
        title: "Preise pro Nacht für zwei Personen, das ganze Jahr",
        intro: "Die ganze Woche derselbe ehrliche Preis — auch am Wochenende und ohne Portalgebühren. Für längere Aufenthalte im Winter oder Frühling machen wir Ihnen gerne ein individuelles Angebot.",
        seasons: [
          {
            id: "low",
            name: "Nebensaison",
            months: "Nov – März",
            monthsShort: "Nov, Dez, Jan, Feb, März",
            desc: "Stille Morgen am Meer, Mandelblüte im Hinterland und milde Wintersonne — perfekt zum Überwintern und für Workation."
          },
          {
            id: "mid",
            name: "Zwischensaison",
            months: "Apr, Mai & Okt",
            monthsShort: "Apr, Mai, Okt",
            desc: "Angenehme Temperaturen für Küstenwanderungen, Radtouren und entspanntes Baden in der Cala Marçal."
          },
          {
            id: "midHigh",
            name: "Vor- & Nachsaison",
            months: "Jun & Sep",
            monthsShort: "Jun, Sep",
            desc: "Lange mediterrane Abende, angenehm warmes türkisfarbenes Wasser und entspannte Dorfatmosphäre abseits der Hochsaison."
          },
          {
            id: "peak",
            name: "Hauptsaison",
            months: "Jul & Aug",
            monthsShort: "Jul, Aug",
            desc: "Hochsommer an Mallorcas Ostküste — morgens in unter einer Minute von der Haustür ins klare Wasser der Cala Marçal."
          }
        ],
        groups: ["Loremar 1 & 2 (60–62 m²)", "Loremar 3 (72 m²)"],
        tableCaption: "Grundpreise pro Nacht in Euro für zwei Personen nach Monat",
        policies: [
          {
            lead: "+10 € / Nacht",
            text: "für jeden weiteren Erwachsenen, bis zu maximal vier Gästen pro Wohnung."
          },
          {
            lead: "Kinder unter 14 wohnen gratis.",
            text: "Ab 14 Jahren zählen sie als Erwachsene."
          },
          {
            lead: "Balearen-Touristensteuer (Ecotasa)",
            text: "ist nicht enthalten und wird bei Anreise gezahlt: 2 € pro Person/Nacht ab 16 Jahren für die ersten 8 Nächte, ab der 9. Nacht 1 €."
          }
        ],
        estimator: {
          eyebrow: "Direkte Anfrage · Keine Buchungsgebühren",
          title: "Preis schätzen & persönlich anfragen",
          arrival: "Anreise",
          departure: "Abreise",
          adults: "Erwachsene (und Kinder ab 14)",
          children: "Kinder unter 14",
          apartment: "Gewünschte Wohnung",
          anyApartment: "Egal welche der drei (1, 2 oder 3)",
          anyApartmentShort: "eine Wohnung",
          name: "Ihr Name",
          namePlaceholder: "z. B. Anna & Markus",
          notes: "Sonst noch etwas? (Flugzeiten, Hochstuhl, andere Wohnungen…)",
          notesPlaceholder: "Optionale Hinweise oder Fragen an unsere Familie",
          estimatedLabel: "Geschätzter Unterkunftspreis",
          fromPrefix: "Ab",
          nights: "Nächte",
          night1: "Nacht",
          baseStay: "Grundpreis (2 Gäste)",
          extraAdultsLabel: "Zuschlag weitere Erwachsene",
          ecotasaLabel: "Geschätzte Ecotasa (bei Anreise, ab 16 J.)",
          taxNote: "zzgl. Touristensteuer (Ecotasa)",
          pickDates: "Wählen Sie An- und Abreisedatum, um sofort eine Preisübersicht zu sehen.",
          badDates: "Die Abreise muss nach der Anreise liegen.",
          tooMany: "Jede Wohnung bietet Platz für höchstens vier Personen. Reisen Sie mit mehr Gästen? Fragen Sie uns nach zwei Wohnungen zusammen oder der Dachwohnung mit drei Schlafzimmern.",
          previewLabel: "Vorschau Ihrer Nachricht",
          sendWa: "Per WhatsApp senden",
          sendMail: "Per E-Mail senden",
          copy: "Text kopieren",
          copied: "Text kopiert",
          noBook: "Dies ist eine persönliche Anfrage, keine automatische Buchung. Wir antworten direkt und bestätigen die Verfügbarkeit.",
          buildMessage: function (o) {
            return (
              "Hallo! Ich interessiere mich für " + o.apt + " in den Apartamentos Loremar.\n" +
              "Anreise: " + o.i + "\n" +
              "Abreise: " + o.o + " (" + o.n + ")\n" +
              "Gäste: " + o.a + " Erwachsene" + (o.a === 1 ? "r" : "") +
              (o.c ? ", " + o.c + " Kind" + (o.c === 1 ? "" : "er") + " unter 14" : "") +
              (o.est ? "\nPreisrechner Ihrer Website: " + o.est + " (zzgl. Ecotasa)." : "") +
              (o.m ? "\n\n" + o.m : "") +
              (o.name ? "\n\nViele Grüße,\n" + o.name : "")
            );
          }
        }
      },
      beach: {
        eyebrow: "Ihr Hausstrand",
        title: "Die Cala Marçal liegt fünfzig Meter vor der Tür",
        p1: "Feiner weißer Sand, leuchtend türkises Wasser und eine so geschützte Bucht, dass die Wellen selbst an windigen Tagen sanft bleiben.",
        p2: "Ein ebener Holzsteg führt bis ans Wasser — ideal mit Kinderwagen oder Rollstuhl. Kein Wunder, dass Familien und Frühschwimmer die Cala Marçal so sehr lieben.",
        checklist: [
          "Öffentliche Toiletten und Strandduschen",
          "Sonnenliegen und Schirme zum Mieten",
          "Chiringuito direkt am Strand für Getränke und Snacks",
          "Weitere Restaurants und Cafés rund um die Bucht",
          "Holzsteg bis unmittelbar ans Wasser",
          "Flaches, windgeschütztes Wasser für Kinder"
        ]
      },
      area: {
        eyebrow: "Portocolom & Mallorcas Osten",
        title: "Ein Fischerdorf, das das ganze Jahr über lebt",
        p1: "Portocolom besitzt den größten Naturhafen Mallorcas, einen markanten Leuchtturm und eine Uferpromenade, die sich an lauen Abenden mit Leben füllt. Der Legende nach wurde Christoph Kolumbus hier geboren — daher der Name.",
        p2: "Perfekt für alle, die Ruhe, Natur und gute Küche abseits großer Ferienanlagen schätzen. Weil viele Einheimische das ganze Jahr hier wohnen, bleiben zahlreiche gute Restaurants auch im Winter geöffnet.",
        mapCard: {
          eyebrow: "Orientierung",
          title: "Zwischen Cala Marçal und dem Alten Hafen",
          subtitle: "Die Carrer de la Gavina 21 liegt ruhig auf der Landzunge direkt an der Cala Marçal, 3 km von der historischen Hafenpromenade entfernt.",
          openMaps: "In Google Maps öffnen"
        },
        tabs: {
          beaches: "Strände & Buchten",
          trips: "Ausflüge",
          markets: "Wochenmärkte"
        },
        beaches: [
          { name: "s'Arenal", dist: "5 Min", desc: "Richtung Leuchtturm. Windgeschützt, mit Hafenblick und Parkplatz direkt nebenan — besonders bei Einheimischen beliebt." },
          { name: "s'Algar", dist: "", desc: "Kein Sandstrand, dafür schöne Badestellen im Fels und Küstenwege, an denen Mallorquiner abends picknicken." },
          { name: "Cala Sa Nau", dist: "", desc: "Kleine Traumbucht Richtung Cala d'Or mit glasklarem Wasser und Chiringuito. In der Hochsaison am besten früh da sein." },
          { name: "Naturpark Mondragó", dist: "", desc: "S'Amarador, Cala Mondragó und Caló des Borgit mit leichten Wegen durch Pinienwälder — auch per Boot ein Erlebnis." },
          { name: "Cala Mitjana", dist: "", desc: "Versteckte kleine Bucht gleich nach der Cala Sa Nau, erreichbar zu Fuß oder vom Meer aus." },
          { name: "Cala Murada & Cala Domingo", dist: "", desc: "Schöne Sandbuchten nördlich von Portocolom, nur eine kurze Autofahrt entfernt." }
        ],
        trips: [
          { name: "Santuari de Sant Salvador", dist: "", desc: "Kloster hoch auf dem Berg über Felanitx mit der schönsten Rundumsicht der gesamten Region." },
          { name: "Santanyí", dist: "", desc: "Bezauberndes Sandsteinstädtchen mit Galerien, Cafés und bekanntem Markt am Mittwoch und Samstag." },
          { name: "Cap de ses Salines", dist: "30 Min", desc: "Vom Leuchtturm aus rechts der Küste folgen — nach 20 bis 30 Minuten wartet ein naturbelassener Strand." },
          { name: "Es Trenc", dist: "35 Min", desc: "Mallorcas langer, berühmter Naturstrand. Am schönsten außerhalb der Hochsaison, kombiniert mit Colònia de Sant Jordi." },
          { name: "Küstenwanderungen", dist: "", desc: "Traumhafte Wege entlang von s'Algar, den Klippen von Cales de Mallorca oder von Cala Llombards zur Caló des Moro." },
          { name: "Cap de Formentor", dist: "", desc: "Ganz im Norden der Insel — lässt sich wunderbar mit dem Sonntagsmarkt in Pollença verbinden." }
        ],
        markets: {
          daysShort: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
          nearby: [
            [],
            ["Portocolom (9–16 Uhr, Carrer de la Marina)"],
            ["Santanyí"],
            ["Campos (mit Kunsthandwerk)"],
            [],
            ["Santanyí (der große)", "Campos", "Portocolom"],
            ["Felanitx (großer Markt)"]
          ],
          note: "Märkte rund um Portocolom nach Wochentag. In kleinen Dörfern besteht ein Markt manchmal nur aus wenigen Ständen — fragen Sie uns einfach, ob sich die Fahrt lohnt.",
          allSummary: "Alle Wochenmärkte Mallorcas im Überblick (Montag bis Sonntag)",
          all: [
            ["Montag", "Caimari, Cala Millor, Calvià, Lloret de Vistalegre, Manacor, Mancor de la Vall, Montuïri."],
            ["Dienstag", "Alcúdia, Alqueria Blanca, Artà, Campanet, Llubí, Peguera, Pina, Porreres, Portocolom, Santa Margalida, Palma: Plaça Bisbe Berenguer de Palou und Plaça dels Patins (Bio)."],
            ["Mittwoch", "Andratx, Arenal, Sa Cabana, Capdepera, Cas Concos, Deià, Petra, Port de Pollença, Sa Ràpita, Santanyí, Selva, Sencelles, Sineu, Vilafranca, Coll d'en Rabassa (Calle Cardenal Rosell)."],
            ["Donnerstag", "Arenal, Ariany, Campos (auch Kunsthandwerk), Consell, Inca, Pòrtol, Port de Sóller, Sant Joan, Sant Llorenç (Gastromarkt), Ses Salines, Universitätscampus (Bio, 10:30–14:30)."],
            ["Freitag", "Algaida, Binissalem, Can Picafort, Llucmajor (auch Bio), Maria de la Salut, Son Ferrer, Son Servera, Son Carrió."],
            ["Samstag", "Alaró, Biniali, Búger, Bunyola, Cala Rajada, Sineu (Flohmarkt, 10–14), Campanet, Campos, Colònia de Sant Pere, Costitx, Esporles, Lloseta, Palma (Bio, Plaça Bisbe Berenguer de Palou, 8–14), Portocolom, Santa Eugènia, Santa Margalida, Santa Ponça, Santanyí (auch Kunsthandwerk und Kleidung), Sóller, Son Ferriol."],
            ["Sonntag", "Kloster Lluc (Kunsthandwerk, 10–14), Alcúdia, Felanitx, Llucmajor, Muro, Pollença, Porto Cristo, Sa Pobla, Santa Maria (auch Bio), Valldemossa, Gewerbegebiet Marratxí (Bio, 9–14)."]
          ]
        }
      },
      hosts: {
        eyebrow: "Familiäre Gastfreundschaft",
        title: "Hallo, Ciao y Hola!",
        p1: "Loremar wird persönlich von unserer Familie geführt. Von der ersten Anfrage bis zur Abreise sprechen Sie direkt mit uns — ohne Umwege und ohne anonyme Hotline.",
        p2: "Während Ihres Aufenthalts sind wir immer nur eine kurze Nachricht entfernt: ganz gleich, ob in der Wohnung etwas gerichtet werden muss oder ob Sie wissen möchten, welche Cala heute spiegelglatt ist, wo man am Hafen gut isst oder welcher Markt sich lohnt.",
        phoneLabel: "Telefon & WhatsApp",
        emailLabel: "E-Mail",
        addressLabel: "Adresse",
        directionsLabel: "Auf Google Maps ansehen"
      },
      faq: {
        eyebrow: "Gut zu wissen",
        title: "Häufig gestellte Fragen",
        subtitle: "Die wichtigsten Antworten rund um Ihren Aufenthalt in Portocolom.",
        items: [
          {
            q: "Wie weit ist es zur Cala Marçal und ist der Strand barrierefrei erreichbar?",
            a: "Die Cala Marçal liegt nur 50 Meter unsere ruhige Straße hinunter — weniger als eine Minute zu Fuß. Die Bucht ist gut geschützt mit flachem, klarem Wasser, und ein Holzsteg führt bis ans Ufer, sodass der Zugang mit Kinderwagen oder Rollstuhl bequem möglich ist. Duschen, Toiletten, Liegen, Chiringuito und Restaurants liegen direkt an der Bucht."
          },
          {
            q: "Was ist im Übernachtungspreis enthalten und wie funktioniert die Ecotasa?",
            a: "Unsere Nachtpreise (70 €–130 € je nach Saison und Wohnung) gelten für zwei Personen inklusive Glasfaser-WLAN, Klimaanlage, Bettwäsche, Handtüchern, voll ausgestatteter Küche und Waschmaschine — werktags wie am Wochenende zum selben Preis. Jeder weitere Erwachsene kostet 10 €/Nacht (bis 4 Gäste), Kinder unter 14 wohnen gratis. Die balearische Touristensteuer (Ecotasa) wird bei Anreise separat gezahlt: 2 € pro Person und Nacht ab 16 Jahren für die ersten 8 Nächte, ab der 9. Nacht 1 €."
          },
          {
            q: "Wie laufen Direktbuchung, Check-in und Check-out ab?",
            a: "Senden Sie uns einfach Ihre Wunschdaten per WhatsApp oder E-Mail. Wir antworten persönlich, bestätigen die Verfügbarkeit und klären alle Details direkt — ohne Portalgebühren. Ankunft und Schlüsselübergabe stimmen wir flexibel auf Ihre Flugzeit ab, damit Sie in der Carrer de la Gavina 21 entspannt ankommen. Wir akzeptieren Visa und Mastercard."
          },
          {
            q: "Eignen sich die Wohnungen für Familien mit Kindern oder Babys?",
            a: "Ganz wunderbar. Kinder unter 14 Jahren übernachten kostenlos, ein Hochstuhl steht für die Kleinen bereit, und jede Wohnung bietet zwei getrennte Schlafzimmer (1,80-m-Doppelbett plus zwei Einzelbetten, die sich auch zusammenschieben lassen), eine richtige Küche mit Backofen und Spülmaschine sowie eine eigene Waschmaschine — mit der flachen Cala Marçal nur 50 Meter entfernt."
          },
          {
            q: "Gibt es Parkplätze und wie kommen wir vom Flughafen Palma (PMI) nach Portocolom?",
            a: "Kostenlose öffentliche Parkplätze finden Sie direkt beim Haus an der Carrer de la Gavina und in den Nebenstraßen. Vom Flughafen Palma de Mallorca (PMI) fahren Sie etwa 55 Minuten entspannt über die Ma-19 und Felanitx. Möchten Sie ohne Mietwagen anreisen, organisieren wir auf Wunsch gerne einen privaten Flughafentransfer."
          },
          {
            q: "Kann man im Loremar gut remote arbeiten oder im Winter länger bleiben?",
            a: "Ja, sehr gut. Unser schnelles, kostenloses Glasfaser-WLAN eignet sich problemlos für Videokonferenzen, die Straße ist ruhig und jede Wohnung bietet helle Wohnbereiche sowie eigene Balkone. In Portocolom bleiben mehrere gute Restaurants ganzjährig geöffnet, und für längere Aufenthalte in der Nebensaison (November bis März, Grundpreise ab 70 €/Nacht) machen wir gerne ein Sonderangebot."
          },
          {
            q: "Was ist mit den anderen drei Wohnungen im Haus?",
            a: "Insgesamt gehören sechs Ferienwohnungen zum Haus Loremar. Neben Loremar 1, 2 und 3 im 1. Stock (Lizenzen VT/586, VT/410 und VT/585) gibt es eine 2-Zimmer-Wohnung im Erdgeschoss mit eigener Terrasse, eine vierte 3-Zimmer-Wohnung mit Balkon und eine Dachwohnung mit drei Schlafzimmern und großem Balkon. Fragen Sie uns dafür einfach direkt an."
          }
        ]
      },
      footer: {
        tagline: "Familiäre Ferienwohnungen fünfzig Meter von der Cala Marçal in Portocolom.",
        addressTitle: "Adresse",
        contactTitle: "Direkter Kontakt",
        paymentsTitle: "Zahlungsarten",
        licensesTitle: "Offizielle Touristenlizenzen",
        copyright: "© Apartamentos Loremar · Portocolom, Mallorca"
      },
      mobileBar: {
        fromLabel: "Ab 70 € / Nacht",
        cta: "Termin anfragen"
      },
      alts: {
        heroBeach: "Luftaufnahme der Bucht Cala Marçal in Portocolom mit türkisfarbenem Wasser und weißem Sandstrand",
        house: "Das Haus Apartamentos Loremar im warmen Nachmittagslicht mit weißen Wänden, Balkonen und Palme",
        sunrise: "Goldener Sonnenaufgang über dem ruhigen Mittelmeer an der Küste von Portocolom",
        harbour: "Traditionelle Fischerboote vor historischen Häusern am Hafen von Portocolom",
        hosts: "Die Gastgeber von Loremar, ein Paar mit ihrer kleinen Tochter, lächelnd an einem Strand auf Mallorca"
      }
    }
  };

  global.LOREMAR_DATA = Object.freeze({
    CONTACT: CONTACT,
    SEASON: SEASON,
    RATES: RATES,
    PRICING_RULES: PRICING_RULES,
    APTS: APTS,
    SIZE: SIZE,
    COPY: COPY,
    SUPPORTED_LANGS: ["en", "de", "es"],
    DEFAULT_LANG: "en"
  });
})(window);
