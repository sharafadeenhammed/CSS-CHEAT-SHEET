const dropdownBox = document.getElementById("dropdown-box");
const dropdownBtn = document.getElementById("dropdown-btn");


dropdownBtn.addEventListener("click", () => {
  const classList = "mt-10 border-t-2 border-gray-300 pt-5".split(" ");
  dropdownBox.classList.toggle("h-[120px]");
  if (dropdownBox.classList.contains("h-[120px]")) {
   classList.forEach((item) => dropdownBox.classList.add(item));
  }
  else {
    classList.forEach((item) => dropdownBox.classList.remove(item));
  }
})