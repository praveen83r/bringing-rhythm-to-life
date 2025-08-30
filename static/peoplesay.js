const testimonials = [
    { text: "Her choreography made our wedding so memorable!", author: "– Happy Couple" },
    { text: "An amazing trainer! I finally found confidence in dance.", author: "– Student" },
    { text: "She brought so much energy to our corporate event!", author: "– Event Manager" },
    { text: "The best dance teacher I’ve ever had, so patient and fun!", author: "– Zumba Participant" },
    { text: "Our family sangeet was a hit thanks to her unique moves!", author: "– Bride’s Sister" }
  ];
  
  let index = 0;
  const reviewEl = document.getElementById("review");
  const authorEl = document.getElementById("author");
  const testimonialBox = document.getElementById("testimonial");
  const dotsContainer = document.getElementById("dots");
  
  // Create dots
  testimonials.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => showTestimonial(i));
    dotsContainer.appendChild(dot);
  });
  
  const dots = document.querySelectorAll(".dot");
  
  function showTestimonial(i) {
    testimonialBox.style.opacity = 0;
    setTimeout(() => {
      reviewEl.textContent = testimonials[i].text;
      authorEl.textContent = testimonials[i].author;
      testimonialBox.style.opacity = 1;
      dots.forEach(dot => dot.classList.remove("active"));
      dots[i].classList.add("active");
      index = i;
    }, 400);
  }
  
  document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + testimonials.length) % testimonials.length;
    showTestimonial(index);
  });
  
  document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
  });
  
  // Auto slide
  setInterval(() => {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
  }, 4000);
  