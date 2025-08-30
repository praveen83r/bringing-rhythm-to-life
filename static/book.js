// Simple form handler
  document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(this);

  const response = await fetch("/send-mail", {
    method: "POST",
    body: formData
  });

  const result = await response.json();
  alert(result.message);
});
