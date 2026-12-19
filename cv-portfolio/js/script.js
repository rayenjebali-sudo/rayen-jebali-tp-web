// Active ou désactive le thème sombre.
const themeButton = document.getElementById("theme-button");
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  themeButton.textContent = document.body.classList.contains("dark") ? "Mode clair" : "Mode sombre";
});

// Vérifie les champs du formulaire avant de confirmer leur validité.
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    formMessage.textContent = "Veuillez remplir correctement tous les champs.";
    contactForm.reportValidity();
    return;
  }
  formMessage.textContent = "Formulaire valide ! Ajoutez un service d'envoi pour recevoir réellement les messages.";
  contactForm.reset();
});

// Permet de revenir rapidement en haut de la page.
document.getElementById("top-button").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
