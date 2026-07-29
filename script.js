let index = 0;
const quoteElement = document.getElementById("quote");

function changeQuote() {
  if (!quoteElement) return;

  quoteElement.classList.remove("show");

  setTimeout(() => {
    quoteElement.textContent = quotes[index];
    quoteElement.classList.add("show");

    index = (index + 1) % quotes.length;
  }, 400);
}

if (quoteElement) {
  changeQuote();
  setInterval(changeQuote, 4000);
}

// TRADUCTION
async function loadLanguage(lang) {
  const response = await fetch(`${lang}.json`);
  const translations = await response.json();

  document.querySelectorAll("[data-key]").forEach((el) => {
    const key = el.getAttribute("data-key");
    if (translations[key]) el.innerHTML = translations[key];
  });

  localStorage.setItem("lang", lang);
}

function changeLang(lang) {
  const langNames = { fr: "Français", en: "English" };

  const currentLangEl = document.getElementById("current-lang");
  if (currentLangEl) {
    currentLangEl.innerText = langNames[lang];
  }

  loadLanguage(lang);

  const menu = document.getElementById("lang-menu");
  if (menu) menu.classList.add("hidden");
}

// DOM READY
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "fr";
  const langNames = { fr: "Français", en: "English" };

  const currentLangEl = document.getElementById("current-lang");
  if (currentLangEl) {
    currentLangEl.innerText = langNames[savedLang];
  }

  loadLanguage(savedLang);

  // MENU
  const menuBtn = document.getElementById("menu-btn");
  const sidebar = document.getElementById("sidebar");
  const closeBtn = document.getElementById("close-btn");

  if (menuBtn && sidebar && closeBtn) {
    menuBtn.onclick = () => {
      sidebar.classList.add("active");
      document.body.style.overflow = "hidden";
    };

    closeBtn.onclick = () => {
      sidebar.classList.remove("active");
      document.body.style.overflow = "";
    };
  }
});

document.querySelectorAll(".faq-question").forEach((q) => {
  q.onclick = () => {
    q.classList.toggle("active");

    const answer = q.nextElementSibling;
    answer.classList.toggle("show");
  };
});

// LANG MENU
function toggleMenu() {
  const menu = document.getElementById("lang-menu");
  if (menu) menu.classList.toggle("hidden");
}

// ================= SIDEBAR : fermeture puis scroll =================

const sidebar = document.getElementById("sidebar");

if (sidebar) {
  sidebar.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));

      sidebar.classList.remove("active");
      document.body.style.overflow = "";

      setTimeout(() => {
        target?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300); // même durée que l'animation CSS de la sidebar
    });
  });
}

// ANIMATION SITE MODERNE
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        entry.target.classList.remove("active");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

// FAQ TOGGLE
const questions = document.querySelectorAll(".faq-question");

questions.forEach((q) => {
  q.onclick = () => {
    const answer = q.nextElementSibling;
    answer.classList.toggle("show");
  };
});

// ==============================
// FORMULAIRE DE CONTACT
// ==============================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formMessage.textContent =
      "Merci ! Votre message a bien été préparé. Notre équipe vous contactera prochainement.";

    formMessage.style.color = "#198754";

    contactForm.reset();
  });
}
