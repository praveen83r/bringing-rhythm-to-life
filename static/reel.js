// ===== MOBILE NAV TOGGLE =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// ===== TABS FILTER =====
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab");
  const cards = document.querySelectorAll(".card");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      cards.forEach(card => {
        if (filter === "all" || card.classList.contains(filter)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ===== Play/Pause Button Overlay for Videos =====
  document.querySelectorAll('.video-container').forEach(container => {
    const video = container.querySelector('video');
    const playBtn = container.querySelector('.play-btn');
    if (video && playBtn) {
      // Helper to set icon
      function setIcon(isPlaying) {
        playBtn.innerHTML = isPlaying
          ? `<svg viewBox="0 0 48 48"><rect x="14" y="14" width="7" height="20" rx="2"/><rect x="27" y="14" width="7" height="20" rx="2"/></svg>`
          : `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="none"/><polygon points="18,14 36,24 18,34"/></svg>`;
      }
      setIcon(false);
      playBtn.addEventListener('click', () => {
        if (video.paused) {
          video.play();
          playBtn.style.display = 'none';
        }
      });
      video.addEventListener('pause', () => {
        setIcon(false);
        playBtn.style.display = '';
      });
      video.addEventListener('ended', () => {
        setIcon(false);
        playBtn.style.display = '';
      });
      // Allow pausing by clicking the video
      video.addEventListener('click', () => {
        if (!video.paused) {
          video.pause();
        }
      });
      video.addEventListener('play', () => {
        setIcon(true);
      });
    }
  });

  // ===== Fade-in Animation =====
  const grid = document.querySelector('.grid');
  if (grid) {
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(30px)';
    setTimeout(() => {
      grid.style.transition = 'all 0.8s ease-out';
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 200);
  }
});
