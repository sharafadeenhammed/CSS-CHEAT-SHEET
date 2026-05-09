const toggleLoginMode = document.getElementById("login-mode-toggler");
const loginModeLabel = document.getElementById("login-mode-label");
const loginInput = document.getElementById("login-input");
const phoneCodeSpan = document.getElementById("phone-code-input");

toggleLoginMode.addEventListener("click", toogler);

function toogler() {
  if (toggleLoginMode.innerText.toLocaleLowerCase().includes("phone")) {
    // change to phone input
    toggleLoginMode.textContent = "Email Login";
    phoneCodeSpan.style.display = "inline";
    loginInput.setAttribute("placeholder", "Please enter your phone number");
    loginModeLabel.textContent = "Mobile number";
    loginInput.value = "";
  } else {
    // change to phone input
    toggleLoginMode.textContent = "Phone Login";
    phoneCodeSpan.style.display = "none";
    loginModeLabel.textContent = "Email";
    loginInput.setAttribute("placeholder", "Please enter your email address");
    loginInput.value = "";
  }
}
