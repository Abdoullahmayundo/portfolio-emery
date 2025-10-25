  // Bouton contact (depuis index.html)
const contactBtn = document.getElementById("contactBtn");
if (contactBtn) {
  contactBtn.addEventListener("click", () => {
    window.location.href = "contact.html";
  });
}

// Validation du formulaire (dans contact.html)
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("feedback");

    if (!name || !email || !message) {
      feedback.textContent = "⚠️ Veuillez remplir tous les champs.";
      feedback.style.color = "red";
      return;
    }

    feedback.textContent = "✅ Message envoyé avec succès ! Merci pour votre contact.";
    feedback.style.color = "green";
    form.reset();
  });
}
