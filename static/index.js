// ===== MOBILE NAV TOGGLE =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    // Close menu after click (on mobile)
    navLinks.classList.remove("show");
  });
});

// ===== SHOWREEL BUTTON =====
document.addEventListener("DOMContentLoaded", () => {
  const showreelBtn = document.getElementById("showreel-btn");
  if (showreelBtn) {
    showreelBtn.addEventListener("click", (e) => {
      e.preventDefault();
      // 🔹 Redirect to /reel instead of alert
      window.location.href = "/reel";
    });
  }

  // ===== NAV HIGHLIGHT CURRENT PAGE =====
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll("#nav-links a");

  navItems.forEach(link => {
    // Exact match OR startsWith for cases like /services/xyz
    if (
      link.getAttribute("href") === currentPath ||
      (currentPath.startsWith(link.getAttribute("href")) && link.getAttribute("href") !== "/")
    ) {
      link.classList.add("active");
    }
  });
});
