const menu = document.getElementById("menu");
const sideBar = document.getElementById("side-bar");

menu.addEventListener("click", toggleMenu);
sideBar.addEventListener("click", toggleMenu);

function toggleMenu(e) {
  e.stopPropagation();
  sideBar.classList.toggle("close-side-bar");
}