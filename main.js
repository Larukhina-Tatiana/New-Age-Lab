document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.getElementById("burgerBtn");
  const menu = document.querySelector(".menu");
  const overlay = document.getElementById("menuOverlay");

  burgerBtn.addEventListener("click", () => {
    burgerBtn.classList.toggle("active");
    menu.classList.toggle("open");
  });

  overlay.addEventListener("click", () => {
    burgerBtn.classList.remove("active");
    menu.classList.remove("open");
  });
});
