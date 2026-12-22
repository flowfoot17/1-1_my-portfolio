"use strict";
const initializeScrollReveal = () => {
  const targets = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  targets.forEach((target) => observer.observe(target));
};
document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  initializeTheme();
  initializeGitHub();
  initializeContactForm();
  initializeScrollReveal();

  const year = document.querySelector("#current-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});