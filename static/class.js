document.addEventListener("DOMContentLoaded", () => {
    const scheduleBtn = document.querySelector(".btn-gold");
    const contactBtn = document.querySelector(".btn-outline");
  
    scheduleBtn.addEventListener("click", () => {
      alert("Schedule request submitted! We’ll get back to you.");
    });
  
    contactBtn.addEventListener("click", () => {
      alert("Contact form will open soon!");
    });
  });
  