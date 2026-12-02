const toggle = document.getElementById("langToggle");
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();
let english = false;
toggle.addEventListener("click", () => {
  english = !english;
  document.body.classList.toggle("en", english);
  document.documentElement.lang = english ? "en" : "ar";
  document.documentElement.dir = english ? "ltr" : "rtl";
  document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.textContent = english ? el.dataset.en : el.dataset.ar;
  });
  toggle.textContent = english ? "AR / EN" : "EN / AR";
});
