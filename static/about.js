// Optional animations (fade-in)
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".about-container, .exp-box");
  elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "0.8s ease-out";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 200);
  });
});
// ===== Mobile Menu Toggle =====
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");

  if (toggle) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  // ===== Smooth Fade-in for About Page =====
  const aboutContainer = document.querySelector(".about-container");
  if (aboutContainer) {
    aboutContainer.style.opacity = "0";
    aboutContainer.style.transform = "translateY(30px)";
    setTimeout(() => {
      aboutContainer.style.transition = "all 0.8s ease-out";
      aboutContainer.style.opacity = "1";
      aboutContainer.style.transform = "translateY(0)";
    }, 200);
  }
});