/**
 * Pet laundry page header — on-page section links, EN/ES, call + schedule.
 * Links stay on this page (no redirect to the main Maytag site).
 */
(function () {
  const SCHEDULE_URL = "https://maytag.custx.bubblepayportal.com/";
  const PHONE_HREF = "tel:9842059506";

  const NAV_LINKS = [
    { href: "#how-it-works", key: "nav.pet", fallback: "Pet Laundry" },
    { href: "#pricing", key: "nav.pricing", fallback: "Pricing" },
    { href: "#contact", key: "nav.quote", fallback: "Quote" },
    { href: "#faq", key: "nav.faq", fallback: "FAQ" },
  ];

  function navLinksMarkup(className) {
    return NAV_LINKS.map(
      (item) =>
        `<a class="${className}" href="${item.href}" data-i18n="${item.key}">${item.fallback}</a>`
    ).join("\n");
  }

  function headerMarkup() {
    return `
<header class="site-header">
  <div class="site-nav">
    <div class="rail nav-bar">
      <a class="logo" href="#top" data-i18n-aria="header.logoAria" aria-label="Maytag Pet Laundry home">
        <img
          src="assets/images/logo-nav.svg"
          alt="Maytag Laundry"
          data-i18n-alt="header.logoAlt"
        />
      </a>

      <nav class="header-nav" aria-label="Page sections">
        ${navLinksMarkup("header-nav-link")}
      </nav>

      <div class="header-actions">
        <div class="lang-toggle" role="group" data-i18n-aria="header.langLabel" aria-label="Language selection">
          <button type="button" class="lang-btn" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" class="lang-btn" data-lang="es" aria-pressed="false">ES</button>
        </div>

        <a class="header-btn header-btn-outline header-call-desktop" href="${PHONE_HREF}">
          <span data-i18n="header.callUs">Call for Support</span>
        </a>
        <a
          class="header-btn header-btn-solid header-schedule-desktop"
          href="${SCHEDULE_URL}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span data-i18n="header.schedulePickup">Schedule a Pickup</span>
        </a>

        <a
          class="mobile-call"
          href="${PHONE_HREF}"
          data-i18n-aria="header.callUs"
          aria-label="Call for Support"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span data-i18n="header.call">Call</span>
        </a>

        <button
          type="button"
          class="icon-btn menu-toggle"
          id="menuToggle"
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Open menu"
        >
          <svg id="menuIcon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
      <div class="mobile-nav-inner">
        ${navLinksMarkup("mobile-nav-link")}
      </div>
    </div>
  </div>
</header>
`.trim();
  }

  function wireLanguageToggle(root) {
    root.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (window.MaytagI18n) {
          window.MaytagI18n.setLanguage(lang);
        } else {
          root.querySelectorAll(".lang-btn").forEach((b) => {
            b.setAttribute(
              "aria-pressed",
              b.getAttribute("data-lang") === lang ? "true" : "false"
            );
          });
        }
      });
    });
  }

  function wireMobileMenu(root) {
    const toggle = root.querySelector("#menuToggle");
    const mobileNav = root.querySelector("#mobile-nav");
    const menuIcon = root.querySelector("#menuIcon");
    if (!toggle || !mobileNav) return;

    const setOpen = (open) => {
      mobileNav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (menuIcon) {
        menuIcon.innerHTML = open
          ? '<path d="M6 6l12 12M18 6L6 18"/>'
          : '<path d="M4 7h16M4 12h16M4 17h16"/>';
      }
    };

    toggle.addEventListener("click", () => {
      setOpen(!mobileNav.classList.contains("open"));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  function mountHeader(target = "#site-header-root") {
    const el =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!el) {
      console.warn("[header] Mount target not found:", target);
      return null;
    }
    el.outerHTML = headerMarkup();
    const header = document.querySelector(".site-header");
    if (header) {
      wireLanguageToggle(header);
      wireMobileMenu(header);
    }
    if (window.MaytagI18n) {
      window.MaytagI18n.applyLanguage(window.MaytagI18n.getLang());
    }
    return header;
  }

  window.MaytagHeader = { mountHeader, headerMarkup };
})();
