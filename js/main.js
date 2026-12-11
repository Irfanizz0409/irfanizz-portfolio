"use strict";

const root = document.documentElement;
root.classList.add("js");

// Theme choice is shared across all pages.
const themeToggle = document.getElementById("themeToggle");
const themeOptions = document.querySelectorAll("[data-theme-choice]");

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("irfanizz-theme", theme);
  themeOptions.forEach((button) => button.classList.toggle("active", button.dataset.themeChoice === theme));
}

setTheme(localStorage.getItem("irfanizz-theme") === "light" ? "light" : "dark");
themeToggle?.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
themeOptions.forEach((button) => button.addEventListener("click", () => setTheme(button.dataset.themeChoice)));

// Change translated text while preserving arrow icons.
const languageButtons = document.querySelectorAll("[data-lang]");

function setTranslatedText(element, value) {
  const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (element.children.length && textNode) textNode.textContent = value + " ";
  else if (element.children.length) element.insertBefore(document.createTextNode(value + " "), element.firstChild);
  else element.textContent = value;
}

function setLanguage(language) {
  root.lang = language;
  document.querySelectorAll("[data-ms][data-en]").forEach((element) => setTranslatedText(element, element.dataset[language]));
  languageButtons.forEach((button) => button.classList.toggle("active", button.dataset.lang === language));
  localStorage.setItem("irfanizz-language", language);
}

languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
setLanguage(localStorage.getItem("irfanizz-language") === "en" ? "en" : "ms");

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const menuPanel = document.getElementById("menuPanel");
const menuBackdrop = document.getElementById("menuBackdrop");

function openMenu() {
  menuPanel.classList.add("open");
  menuBackdrop.classList.add("visible");
  menuPanel.removeAttribute("inert");
  menuPanel.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
  closeMenu.focus();
}

function hideMenu() {
  menuPanel.classList.remove("open");
  menuBackdrop.classList.remove("visible");
  menuPanel.setAttribute("inert", "");
  menuPanel.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  menuToggle.focus();
}

menuToggle?.addEventListener("click", () => menuPanel.classList.contains("open") ? hideMenu() : openMenu());
closeMenu?.addEventListener("click", hideMenu);
menuBackdrop?.addEventListener("click", hideMenu);
document.querySelectorAll(".menu-link, .contact-cta").forEach((link) => link.addEventListener("click", hideMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuPanel?.classList.contains("open")) hideMenu();
});

// Highlight the current page in the menu; supports /about and about.html.
const currentSegment = location.pathname.split("/").filter(Boolean).pop() || "index";
const currentPage = currentSegment.replace(/\.html$/i, "") || "index";
document.querySelectorAll(".menu-link[data-page]").forEach((link) => {
  const page = currentPage === "index" ? "home" : currentPage;
  link.classList.toggle("active", link.dataset.page === page);
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


// Reveal content as each section enters the viewport.
const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
