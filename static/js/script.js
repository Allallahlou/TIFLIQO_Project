
/* ---------- TIFLIQO LANGUAGE SYSTEM ---------- */

document.addEventListener("DOMContentLoaded", function () {

  const translations = {
    ar: {
      home: "الرئيسية",
      services: "خدماتنا",
      process: "طريقة العمل",
      about: "من نحن"
    },
    fr: {
      home: "Accueil",
      services: "Nos services",
      process: "Notre méthode",
      about: "À propos"
    },
    en: {
      home: "Home",
      services: "Our Services",
      process: "How We Work",
      about: "About Us"
    },
    de: {
      home: "Startseite",
      services: "Dienstleistungen",
      process: "Arbeitsweise",
      about: "Über uns"
    }
  };

  const languageNames = {
    ar: "العربية",
    fr: "Français",
    en: "English",
    de: "Deutsch"
  };

  const toggle = document.getElementById("languageToggle");
  const options = document.getElementById("languageOptions");
  const currentLanguage = document.getElementById("currentLanguage");

  if (!toggle || !options || !currentLanguage) {
    console.error("TIFLIQO: Language elements not found!");
    return;
  }

  function closeMenu() {
    options.hidden = true;
    options.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function changeLanguage(language) {
    if (!translations[language]) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;

      if (Object.prototype.hasOwnProperty.call(translations[language], key)) {
        element.textContent = translations[language][key];
      }
    });

    currentLanguage.textContent = languageNames[language];

    options.querySelectorAll("[data-lang]").forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem("tifliqo-language", language);
    } catch (error) {
      console.warn("Language saving unavailable.");
    }

    document.dispatchEvent(new CustomEvent("tifliqo:languageChanged", {
      detail: { language }
    }));

    closeMenu();
  }

  toggle.addEventListener("click", function(event) {
    event.preventDefault();
    event.stopPropagation();

    if (options.hidden) {
      options.hidden = false;
      options.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      closeMenu();
    }
  });

  options.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", function(event) {
      event.preventDefault();
      event.stopPropagation();
      changeLanguage(this.dataset.lang);
    });
  });

  document.addEventListener("click", function(event) {
    if (!event.target.closest(".language-menu")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closeMenu();
  });

  let savedLanguage = "ar";

  try {
    savedLanguage = localStorage.getItem("tifliqo-language") || "ar";
  } catch (error) {}

  changeLanguage(
    translations[savedLanguage] ? savedLanguage : "ar"
  );

});
