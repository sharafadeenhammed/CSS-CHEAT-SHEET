const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const cardnum = document.getElementById("cardnum");
const expiry = document.getElementById("expiry");
const cvv = document.getElementById("cvv");
const billingAddress = document.getElementById("billingAddress");

// adding event listeners...
firstname.addEventListener("focus", focusContent);
firstname.addEventListener("blur", blurContent);

lastname.addEventListener("focus", focusContent);
lastname.addEventListener("blur", blurContent);

cardnum.addEventListener("focus", focusContent);
cardnum.addEventListener("blur", blurContent);

expiry.addEventListener("focus", focusContent);
expiry.addEventListener("blur", blurContent);

cvv.addEventListener("focus", focusContent);
cvv.addEventListener("blur", blurContent);

billingAddress.addEventListener("focus", focusContent);
billingAddress.addEventListener("blur", blurContent);

const elementArr = [firstname, lastname, cardnum, expiry, cvv];
elementArr.forEach(function (element) {
  element.focus();
  element.blur();
});
function focusContent(e) {
  e.target.previousElementSibling.classList.add("input-focus");
}

function blurContent(e) {
  if (e.target.value != "") return;
  e.target.previousElementSibling.classList.remove("input-focus");
}
