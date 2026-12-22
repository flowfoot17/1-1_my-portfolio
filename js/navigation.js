"use strict";

const initializeNavigation = () => {
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#main-nav");
  const header = document.querySelector(".site-header");

  menuButton?.addEventListener("click", () => {
    const isActive = navigation.classList.toggle("active");
    menuButton.classList.toggle("active", isActive);
    menuButton.setAttribute("aria-expanded", String(isActive));
    menuButton.setAttribute("aria-label", isActive ? "메뉴 닫기" : "메뉴 열기");
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuButton?.classList.remove("active");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 60);
  }, { passive: true }); 
  
  const scrollTopButton = document.querySelector("#scroll-top");

  window.addEventListener("scroll", () => {
    scrollTopButton?.classList.toggle("visible", window.scrollY > 300);
  }, { passive: true });

  scrollTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};