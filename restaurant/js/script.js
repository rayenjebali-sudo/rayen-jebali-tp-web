// Ouvre et ferme le menu de navigation sur les petits écrans.
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Ferme le menu après le choix d'une rubrique.
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Empêche de choisir une date passée pour la réservation.
const bookingDate = document.getElementById("booking-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
bookingDate.min = localToday;

// Vérifie la demande de réservation côté navigateur.
document.getElementById("booking-form").addEventListener("submit", function (event) {
  event.preventDefault();
  if (!this.checkValidity()) {
    this.reportValidity();
    return;
  }
  document.getElementById("booking-message").textContent =
    "Votre demande est prête. Ceci est une démonstration : aucune réservation réelle n'est envoyée.";
  this.reset();
});
