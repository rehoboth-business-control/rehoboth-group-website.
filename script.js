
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
