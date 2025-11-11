// Dynamic year
document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      primaryNav.classList.toggle("is-open");
    });
  }

  // Smooth scroll + active state for section nav
  const sectionLinks = document.querySelectorAll(".section-nav a[href^='#']");
  const sections = Array.from(sectionLinks).map((link) => {
    const id = link.getAttribute("href").slice(1);
    return document.getElementById(id);
  });

  sectionLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 90,
          behavior: "smooth",
        });
      }
    });
  });

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section, index) => {
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const link = sectionLinks[index];
      if (scrollPos >= top && scrollPos < bottom) {
        sectionLinks.forEach((l) => l.classList.remove("is-active"));
        if (link) link.classList.add("is-active");
      }
    });
  });

  // FAQ toggle
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        item.classList.toggle("is-open");
      });
    }
  });

  // Demo form handler
  const form = document.getElementById("interest-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("This is a demo form. Connect this to your CRM or email handler.");
      form.reset();
    });
  }
});
