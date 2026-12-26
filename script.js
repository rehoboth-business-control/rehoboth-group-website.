
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "fr";

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "fr" ? "en" : "fr";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-fr][data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent = currentLanguage === "fr" ? "EN" : "FR";

  document.title = currentLanguage === "fr"
    ? "REHOBOTH GROUP | Discipline • Vision • Intégrité"
    : "REHOBOTH GROUP | Discipline • Vision • Integrity";
});

document.getElementById("year").textContent = new Date().getFullYear();


// Contact form: prepares an email locally; no form data is stored by the website.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const subject = encodeURIComponent("REHOBOTH GROUP — " + data.get("subject"));
    const body = encodeURIComponent(
      "Nom : " + data.get("name") + "\\nE-mail : " + data.get("email") +
      "\\nObjet : " + data.get("subject") + "\\n\\nMessage :\\n" + data.get("message")
    );
    document.getElementById("formNote").textContent = currentLanguage === "fr"
      ? "Votre application e-mail va s’ouvrir pour l’envoi. Vérifiez le message avant de l’envoyer."
      : "Your email application will open. Review the message before sending.";
    window.location.href = "mailto:rehobothgroup5020@gmail.com?subject=" + subject + "&body=" + body;
  });
}
