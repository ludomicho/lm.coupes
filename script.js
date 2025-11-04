// Année dynamique dans le footer
document.getElementById("year").textContent = new Date().getFullYear();

// Message simulé pour le formulaire
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("status").textContent =
    "Merci ! Votre message a été envoyé.";
  form.reset();
});
