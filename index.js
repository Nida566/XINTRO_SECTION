const openMenuBtn = document.querySelector(".menu-toggle-btn");
const closeMenuBtn = document.querySelector(".menu-close-btn");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");

openMenuBtn.addEventListener("click", () => {
  nav.classList.add("active");
  overlay.classList.add("active");
});

closeMenuBtn.addEventListener("click", () => {
  nav.classList.remove("active");
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  nav.classList.remove("active");
  overlay.classList.remove("active");
});

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dropdown = btn.nextElementSibling;
    const isOpen = dropdown.classList.contains("show");

    document
      .querySelectorAll(".dropdown-list")
      .forEach((d) => d.classList.remove("show"));
    document
      .querySelectorAll(".nav-link")
      .forEach((b) => b.classList.remove("link-open"));

    if (!isOpen) {
      dropdown.classList.add("show");
      btn.classList.add("link-open");
    }
  });
});