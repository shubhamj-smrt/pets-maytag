/**
 * EN / ES strings for the pet laundry page.
 * Use data-i18n="key" on elements; HTML allowed via data-i18n-html.
 */
(function () {
  const STORAGE_KEY = "maytag-pet-lang";

  const strings = {
    en: {
      "header.callUs": "Call for Support",
      "header.call": "Call",
      "header.schedulePickup": "Schedule a Pickup",
      "header.langLabel": "Language selection",
      "header.logoAlt": "Maytag Laundry",
      "header.logoAria": "Maytag Pet Laundry home",
      "nav.pet": "Pet Laundry",
      "nav.pricing": "Pricing",
      "nav.quote": "Quote",
      "nav.faq": "FAQ",

      "hero.badge": "For homes & businesses in RTP",
      "hero.title": "Pet laundry,<br />picked up and<br />handled.",
      "hero.subtitle":
        "We wash the bulky, hairy stuff your machine can’t, in commercial machines built for it. Free pickup & delivery\u00A0included.",
      "hero.cta": "Schedule a Pickup",
      "hero.ctaSecondary": "View Main Site",

      "audience.homeLabel": "For homes",
      "audience.homeTitle": "A Cleaner Spot For Your\u00A0Pet",
      "audience.homeBody":
        "Dog beds, blankets, and bedding washed and delivered back fresh. Drop off, or we’ll come get\u00A0it.",
      "audience.bizLabel": "For businesses",
      "audience.bizTitle": "Laundry, off your team’s\u00A0plate",
      "audience.bizBody":
        "Groomers, daycares, kennels, and vets: your towels and bedding on a scheduled route, sanitized and back\u00A0fast.",

      "items.eyebrow": "For your home",
      "items.title": "Keep Your Washer for Your Clothes. We’ll Handle Your\u00A0Pet’s.",
      "items.sub":
        "Pet beds, blankets, crate pads, and towels collect hair, odors, and dirt that are tough on home machines. Schedule a pickup, and we’ll clean them in commercial equipment before delivering everything back\u00A0fresh.",
      "items.beds": "Pet Beds",
      "items.pads": "Crate & Kennel\u00A0Pads",
      "items.blankets": "Blankets &\u00A0Throws",
      "items.towels": "Towels",

      "pricing.title": "Pet Bed\u00A0Pricing",
      "pricing.sub":
        "Fresh, clean pet beds made simple with per item pricing based on size. Drop off or ask about pickup and\u00A0delivery.",
      "pricing.small": "Small pet\u00A0bed",
      "pricing.smallSub":
        "For small dogs and cats with compact beds that are easy to\u00A0handle.",
      "pricing.large": "Large pet\u00A0bed",
      "pricing.largeSub":
        "For bigger beds that need a deeper, more thorough\u00A0clean.",
      "pricing.disclaimer":
        "Per-item pricing, paid at drop-off. Extra care may add a little depending on\u00A0condition:",
      "pricing.protein": "Protein stains (urine,\u00A0vomit)",
      "pricing.lightHair": "Light hair",
      "pricing.heavyHair": "Heavy hair",
      "pricing.cta": "Schedule a Pickup",

      "business.eyebrow": "For your business",
      "business.title":
        "Your staff should be with the animals. We’ll take care of the\u00A0washing.",
      "business.sub":
        "We run the laundry for grooming salons, doggy daycares, boarding kennels, and vet clinics across the Triangle. Picked up on a schedule, sanitized in commercial machines, and back within 24–48\u00A0hours.",
      "business.iconGroomers": "Groomers",
      "business.iconDaycare": "Daycare",
      "business.iconVet": "Vet Clinics",
      "business.iconKennels": "Kennels",
      "business.iconSalons": "Salons",
      "business.handleTitle": "What we handle",
      "business.handle1": "Grooming towels",
      "business.handle2": "Kennel & crate bedding",
      "business.handle3": "Floor & kennel mats",
      "business.handle4": "Smocks & uniforms",
      "business.handle5": "Blankets & throws",
      "business.handle6": "Cage liners",
      "business.pricingTitle": "How pricing works",
      "business.pricingBody":
        "Accounts are priced by volume — flat weekly or by the pound, whichever fits your operation. Tell us your rough weekly load and we’ll quote it, first pickup\u00A0free.",
      "business.quoteTitle": "Request a Quote",
      "business.quoteSub":
        "Request a quote — we’ll follow up within one business\u00A0day.",
      "business.quoteCta": "Request a Quote",
      "form.businessName": "Business name",
      "form.businessNamePh": "e.g. Oak City Grooming",
      "form.bizType": "Type",
      "form.bizTypePh": "Select type",
      "form.typeGroomer": "Groomer",
      "form.typeDaycare": "Daycare",
      "form.typeVet": "Vet Clinic",
      "form.typeKennel": "Kennel",
      "form.typeSalon": "Salon",
      "form.typeAdd": "Add",
      "form.bizTypeOtherPh": "e.g. Mobile pet spa",
      "form.weeklyLoad": "Est. weekly load",
      "form.weeklyLoadPh": "e.g. 40 lbs",
      "form.contactReach": "Email or phone",
      "form.contactReachPh": "how should we reach you?",
      "form.thoughts": "Additional thoughts",
      "form.thoughtsPh": "Anything else we should know?",
      "form.hoomanLabel": "Hooman check",
      "form.hoomanIdle": "Hold to prove you’re a Hooman",
      "form.hoomanHolding": "Almost there, Hooman…",
      "form.hoomanDone": "Verified Hooman ✓",
      "form.hoomanHint":
        "Press and hold for 3 seconds — no bots allowed in the laundry room.",
      "form.hoomanRequired": "Hold the Hooman button for 3 seconds to continue.",
      "form.requiredFields": "Please fill in business name, type, and email or phone.",
      "form.sending": "Sending your quote request…",
      "form.success":
        "Got it — we’ll follow up within one business day.",
      "form.error":
        "Something went wrong sending your request. Please try again or call us.",

      "trust.eyebrow": "Why pet owners trust us",
      "trust.title": "Happy Pet. Fresh &amp; Clean.<br />Without the Hassle.",
      "trust.p1Title": "Commercial clean",
      "trust.p1Body":
        "Pro-grade cycles built for fur, dander, and stubborn odors — not a rinse-and-hope home\u00A0load.",
      "trust.p2Title": "Pickup &\u00A0delivery",
      "trust.p2Body": "Free pickup & delivery available. Bag it, leave it, get it back\u00A0clean.",
      "trust.p3Title": "Pet-safe detergents",
      "trust.p3Body":
        "Gentle on skin and noses. Strong on smell — with high-temp wash to help eliminate\u00A0allergens.",
      "trust.c1": "Pet-safe detergents\u00A0used",
      "trust.c2": "High-temp allergen\u00A0wash",
      "trust.c3": "Pickup & delivery\u00A0available",
      "trust.c4": "Same care as wash &\u00A0fold",

      "faq.title": "Common questions",
      "faq.sub":
        'Questions? Call <a href="tel:9842059506" style="color:var(--brand);font-weight:600">(984) 205-9506</a> or email <a href="mailto:help@maytaglaundromat.com" style="color:var(--brand);font-weight:600">help@maytaglaundromat.com</a>.',
      "faq.q1": "How does pickup and delivery\u00A0work?",
      "faq.a1":
        "Schedule online or call us. Drop off in store, or ask about free pickup and delivery. We’ll return items clean and ready for your\u00A0pet.",
      "faq.q2": "What items do you\u00A0wash?",
      "faq.a2":
        "Pet beds, bedding, blankets, throws, towels, and similar soft goods. Not sure? Call and we’ll confirm before you bring them\u00A0in.",
      "faq.q3": "Why are there add-on\u00A0charges?",
      "faq.a3":
        "Pricing may vary with condition. Protein stains, light hair, or heavy hair can require extra care — those add-ons are listed in the pricing table\u00A0above.",
      "faq.q4": "Do you serve\u00A0businesses?",
      "faq.a4":
        "Yes. Groomers, daycare, clinics, kennels, and salons can request a volume quote for recurring\u00A0service.",
      "faq.q5": "Where are you\u00A0located?",
      "faq.a5": "15 Jones Franklin Rd, Raleigh, NC 27606. Open Mon–Sun, 5AM to\u00A011PM.",

      "closing.title": "More Fetch. Less\u00A0Laundry.",
      "closing.sub":
        "For your home or your business — Maytag handles the pet laundry nobody else wants\u00A0to.",
      "closing.cta": "Schedule a Pickup",

      "footer.tagline":
        "Raleigh's premier laundry service. Clean, modern facilities with the latest equipment.",
      "footer.quickLinks": "Quick Links",
      "footer.hoursTitle": "Business Hours",
      "footer.hours": "Mon-Sun, 5AM to 11PM",
      "footer.contactTitle": "Contact Us",
      "footer.home": "Home",
      "footer.pricing": "Services & Pricing",
      "footer.pet": "Pet Laundry",
      "footer.about": "About Us",
      "footer.contact": "Contact",
      "footer.terms": "Terms & Conditions",
      "footer.privacy": "Privacy Policy",
      "footer.rights": "All rights reserved.",
      "footer.maytag": "Maytag Laundry",
    },
    es: {
      "header.callUs": "Llame para soporte",
      "header.call": "Llamar",
      "header.schedulePickup": "Programar una recolección",
      "header.langLabel": "Selección de idioma",
      "header.logoAlt": "Maytag Laundry",
      "header.logoAria": "Inicio Maytag Lavandería para mascotas",
      "nav.pet": "Mascotas",
      "nav.pricing": "Precios",
      "nav.quote": "Cotización",
      "nav.faq": "FAQ",

      "hero.badge": "Para hogares y negocios en RTP",
      "hero.title": "Lavandería para mascotas,<br />recogida y<br />gestionada.",
      "hero.subtitle":
        "Lavamos lo voluminoso y peludo que su máquina no puede, en equipos comerciales hechos para eso. Recogida y entrega gratis incluidas.",
      "hero.cta": "Programar una recolección",
      "hero.ctaSecondary": "Ver sitio principal",

      "audience.homeLabel": "Para hogares",
      "audience.homeTitle": "Un Lugar Más Limpio Para Su\u00A0Mascota",
      "audience.homeBody":
        "Camas, mantas y ropa de cama lavadas y entregadas frescas. Déjelas, o vamos por\u00A0ellas.",
      "audience.bizLabel": "Para negocios",
      "audience.bizTitle": "La lavandería, fuera del plato de su\u00A0equipo",
      "audience.bizBody":
        "Groomers, guarderías, kennels y veterinarias: toallas y ropa de cama en ruta programada, sanitizadas y de vuelta\u00A0rápido.",

      "items.eyebrow": "Para su hogar",
      "items.title": "Deje Su Lavadora para Su Ropa. Nosotros Nos Encargamos de la de Su\u00A0Mascota.",
      "items.sub":
        "Camas, mantas, almohadillas y toallas acumulan pelo, olores y suciedad difíciles para lavadoras caseras. Programe una recogida y las limpiamos en equipo comercial antes de devolverlas\u00A0frescas.",
      "items.beds": "Camas",
      "items.pads": "Almohadillas de\u00A0jaula",
      "items.blankets": "Mantas y\u00A0cobijas",
      "items.towels": "Toallas",

      "pricing.title": "Precios de camas para\u00A0mascotas",
      "pricing.sub":
        "Camas frescas y limpias con precio por artículo según el tamaño. Deje en tienda o pregunte por recogida y\u00A0entrega.",
      "pricing.small": "Cama pequeña",
      "pricing.smallSub":
        "Para perros pequeños y gatos con camas compactas fáciles de\u00A0manejar.",
      "pricing.large": "Cama grande",
      "pricing.largeSub":
        "Para camas más grandes que necesitan una limpieza más\u00A0profunda.",
      "pricing.disclaimer":
        "Precio por artículo, pagado al dejarlo. El cuidado extra puede sumar un poco según la\u00A0condición:",
      "pricing.protein": "Manchas proteicas (orina, vómito)",
      "pricing.lightHair": "Pelo ligero",
      "pricing.heavyHair": "Pelo abundante",
      "pricing.cta": "Programar una recolección",

      "business.eyebrow": "Para su negocio",
      "business.title":
        "Su personal debería estar con los animales. Nosotros nos encargamos del\u00A0lavado.",
      "business.sub":
        "Lavamos para salones de grooming, guarderías, kennels de hospedaje y clínicas veterinarias en el Triangle. Recogida programada, sanitizado en máquinas comerciales y de vuelta en 24–48\u00A0horas.",
      "business.iconGroomers": "Groomers",
      "business.iconDaycare": "Guardería",
      "business.iconVet": "Clínicas",
      "business.iconKennels": "Kennels",
      "business.iconSalons": "Salones",
      "business.handleTitle": "Qué manejamos",
      "business.handle1": "Toallas de grooming",
      "business.handle2": "Ropa de cama de kennel y jaula",
      "business.handle3": "Alfombras de piso y kennel",
      "business.handle4": "Batas y uniformes",
      "business.handle5": "Mantas y cobijas",
      "business.handle6": "Forros de jaula",
      "business.pricingTitle": "Cómo funciona el precio",
      "business.pricingBody":
        "Las cuentas se cotizan por volumen — tarifa semanal fija o por libra, lo que mejor se adapte. Cuéntenos su carga semanal aproximada y la cotizamos; la primera recogida es\u00A0gratis.",
      "business.quoteTitle": "Solicitar una cotización",
      "business.quoteSub":
        "Solicite una cotización — le respondemos en un día\u00A0hábil.",
      "business.quoteCta": "Solicitar una cotización",
      "form.businessName": "Nombre del negocio",
      "form.businessNamePh": "ej. Oak City Grooming",
      "form.bizType": "Tipo",
      "form.bizTypePh": "Seleccione tipo",
      "form.typeGroomer": "Groomer",
      "form.typeDaycare": "Guardería",
      "form.typeVet": "Clínica veterinaria",
      "form.typeKennel": "Kennel",
      "form.typeSalon": "Salón",
      "form.typeAdd": "Añadir",
      "form.bizTypeOtherPh": "ej. Spa móvil para mascotas",
      "form.weeklyLoad": "Carga semanal est.",
      "form.weeklyLoadPh": "ej. 40 lbs",
      "form.contactReach": "Correo o teléfono",
      "form.contactReachPh": "¿cómo le contactamos?",
      "form.thoughts": "Comentarios adicionales",
      "form.thoughtsPh": "¿Algo más que debamos saber?",
      "form.hoomanLabel": "Verificación Hooman",
      "form.hoomanIdle": "Mantén para probar que eres un Hooman",
      "form.hoomanHolding": "Casi, Hooman…",
      "form.hoomanDone": "Hooman verificado ✓",
      "form.hoomanHint":
        "Mantén 3 segundos — no se permiten bots en la lavandería.",
      "form.hoomanRequired": "Mantén el botón Hooman 3 segundos para continuar.",
      "form.requiredFields": "Complete nombre del negocio, tipo y correo o teléfono.",
      "form.sending": "Enviando su solicitud…",
      "form.success":
        "Listo — le responderemos en un día hábil.",
      "form.error":
        "No pudimos enviar la solicitud. Intente de nuevo o llámenos.",

      "trust.eyebrow": "Por qué confían en nosotros",
      "trust.title": "Mascota feliz. Fresco y limpio.<br />Sin complicaciones.",
      "trust.p1Title": "Limpieza comercial",
      "trust.p1Body":
        "Ciclos profesionales para pelo, caspa y olores difíciles — no un enjuague casero.",
      "trust.p2Title": "Recogida y entrega",
      "trust.p2Body":
        "Recogida y entrega gratis disponibles. Empaque, déjelo y recíbalo limpio.",
      "trust.p3Title": "Detergentes seguros para mascotas",
      "trust.p3Body":
        "Suaves con la piel y el olfato. Fuertes con el olor — con lavado a alta temperatura para ayudar a eliminar alérgenos.",
      "trust.c1": "Detergentes seguros para mascotas",
      "trust.c2": "Lavado a alta temperatura",
      "trust.c3": "Recogida y entrega disponibles",
      "trust.c4": "El mismo cuidado que wash & fold",

      "faq.title": "Preguntas frecuentes",
      "faq.sub":
        '¿Preguntas? Llame al <a href="tel:9842059506" style="color:var(--brand);font-weight:600">(984) 205-9506</a> o escriba a <a href="mailto:help@maytaglaundromat.com" style="color:var(--brand);font-weight:600">help@maytaglaundromat.com</a>.',
      "faq.q1": "¿Cómo funciona la recogida y entrega?",
      "faq.a1":
        "Programe en línea o llámenos. Deje en tienda, o pregunte por recogida y entrega gratis. Devolvemos los artículos limpios y listos para su mascota.",
      "faq.q2": "¿Qué artículos lavan?",
      "faq.a2":
        "Camas, ropa de cama, mantas, cobijas, toallas y bienes blandos similares. ¿No está seguro? Llame y confirmamos antes de que los traiga.",
      "faq.q3": "¿Por qué hay cargos adicionales?",
      "faq.a3":
        "El precio puede variar según el estado. Manchas proteicas, pelo ligero o abundante pueden requerir cuidado extra — esos cargos están en la tabla de precios.",
      "faq.q4": "¿Atienden negocios?",
      "faq.a4":
        "Sí. Groomers, guarderías, clínicas, kennels y salones pueden solicitar una cotización por volumen para servicio recurrente.",
      "faq.q5": "¿Dónde están ubicados?",
      "faq.a5": "15 Jones Franklin Rd, Raleigh, NC 27606. Abierto lun–dom, 5AM a 11PM.",

      "closing.title": "Más Juego. Menos\u00A0Lavandería.",
      "closing.sub":
        "Para su hogar o su negocio — Maytag se encarga de la lavandería de mascotas que nadie más\u00A0quiere.",
      "closing.cta": "Programar una recolección",

      "footer.tagline":
        "El servicio de lavandería premier de Raleigh. Instalaciones limpias y modernas con el mejor\u00A0equipo.",
      "footer.quickLinks": "Enlaces rápidos",
      "footer.hoursTitle": "Horario",
      "footer.hours": "Lun-Dom, 5AM a 11PM",
      "footer.contactTitle": "Contáctenos",
      "footer.home": "Inicio",
      "footer.pricing": "Servicios y precios",
      "footer.pet": "Mascotas",
      "footer.about": "Nosotros",
      "footer.contact": "Contacto",
      "footer.terms": "Términos y Condiciones",
      "footer.privacy": "Política de Privacidad",
      "footer.rights": "Todos los derechos reservados.",
      "footer.maytag": "Maytag Laundry",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
    return "en";
  }

  function t(key, lang = getLang()) {
    return (strings[lang] && strings[lang][key]) || strings.en[key] || key;
  }

  function applyLanguage(lang) {
    if (lang !== "en" && lang !== "es") lang = "en";
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key, lang);
      if (value == null) return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key, lang));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key, lang));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", t(key, lang));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang");
      btn.setAttribute("aria-pressed", btnLang === lang ? "true" : "false");
    });

    document.dispatchEvent(
      new CustomEvent("maytag:langchange", { detail: { lang } })
    );
  }

  function setLanguage(lang) {
    applyLanguage(lang);
  }

  window.MaytagI18n = {
    strings,
    t,
    getLang,
    setLanguage,
    applyLanguage,
  };
})();
