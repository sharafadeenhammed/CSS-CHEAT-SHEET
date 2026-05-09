
// const menu = document.getElementById("menu");
// const sideBar = document.getElementById("side-bar");
const firstSlide = document.getElementById("first-slide");
const secondSlide = document.getElementById("second-slide");
const thirdSlide = document.getElementById("third-slide")
const fourthSlide = document.getElementById("fourth-slide")
const cancelBtn = document.getElementById("cancel");
const cancelBtn2 = document.getElementById("cancel-2");
const cancelBtn3 = document.getElementById("cancel-3");
const proceedBtn = document.getElementById("proceed");
const next = document.getElementById("next");
const dataType = document.getElementById("data-type");
const dataPlan = document.getElementById("data-plan");
const amount = document.getElementById("amount");
const phone = document.getElementById("phone-number");
const email = document.getElementById("email");
const bypass = document.getElementById("bypass");

// confirm form values elements 
const networkValueElement= document.getElementById("network-value");
const planValueElement= document.getElementById("plan-value");
const dataValueElement= document.getElementById("data-value");
const emailValueElement= document.getElementById("email-value");
const amountValueElement= document.getElementById("amount-value");
const discountValueElement= document.getElementById("discount-value");
const totalValueElement= document.getElementById("total-value");
const transactionAmountValueElement = document.getElementById("amount-from-transaction");

const dialCodeContainers = Array.from(document.getElementsByClassName("dial-code-container"));


dialCodeContainers.forEach((item) => {
  const dail_code = item.querySelector("#code");
  const openCloseButton = item.querySelector("#toggle-show-dial-code");
  openCloseButton.addEventListener("click", () => {
    const className = "h-[30px]"
    if(dail_code.classList.contains(className)) {
      dail_code.classList.remove(className)
    }
    else {
      dail_code.classList.add(className)
    }
  })
})


const error = document.getElementById("error");
const networks = Array.from(document.getElementsByClassName("select-network"));

let networkValue = null
let typeValue = null;
let planValue = null;
let amountValue = null;
let phoneValue = null;
let emailValue = null;
let bypassValue = false

// menu.addEventListener("click", toggleMenu);
// sideBar.addEventListener("click", toggleMenu);
cancelBtn.addEventListener("click", cancel);
cancelBtn2.addEventListener("click", cancel);
cancelBtn3.addEventListener("click", cancel);
proceedBtn.addEventListener("click", proceed);
dataType.addEventListener("change", changeDataType);
dataPlan.addEventListener("change", changeDataPlan);
amount.addEventListener("input", changeAmount);
phone.addEventListener("input", changePhone);
email.addEventListener("input", changeEmail);
bypass.addEventListener("change", changeBypass);
next.addEventListener("click", showFourthSlide);

for (let i = 0; i < networks.length; i++) {
  networks[ i ].addEventListener("click", selectNetwork);
}

// function toggleMenu(e) {
//   e.stopPropagation();
//   sideBar.classList.toggle("close-side-bar");
// }

function setCheckIndicator(item) {
  for (let i = 0; i < networks.length; i++) {
    networks[ i ].querySelector("#blank").classList.add("block");
    networks[ i ].querySelector("#blank").classList.remove("hidden");
    networks[ i ].querySelector("#check").classList.add("hidden");
    networks[ i ].querySelector("#check").classList.remove("block");
  }
  item.querySelector("#blank").classList.remove("block");
  item.querySelector("#blank").classList.add("hidden");
  item.querySelector("#check").classList.remove("hidden");
  item.querySelector("#check").classList.add("block");
}

function selectNetwork(e) {
  e.stopPropagation();
  const data = e.currentTarget.getAttribute("data-network");
  setCheckIndicator(e.currentTarget);
  networkValue = data;
  firstSlide.classList.add("hidden");
  firstSlide.classList.remove("block");
  secondSlide.classList.add("block");
  secondSlide.classList.remove("hidden");
  thirdSlide.classList.add("hidden");
  thirdSlide.classList.remove("block");
  fourthSlide.classList.add("hidden");
  fourthSlide.classList.remove("block");
}

function cancel(e) {
  window.location.reload();
  e.stopPropagation();
  firstSlide.classList.add("block");
  firstSlide.classList.remove("hidden");
  secondSlide.classList.add("hidden");
  secondSlide.classList.remove("block");
  thirdSlide.classList.add("hidden");
  thirdSlide.classList.remove("block");
  fourthSlide.classList.add("hidden");
  fourthSlide.classList.remove("block");

}
function proceed(e) {
  e.stopPropagation();
  // validate data here
  console.log(
    "values",
    networkValue,
    typeValue ,
    planValue ,
    amountValue ,
    phoneValue ,
    emailValue)
  if( !networkValue ||
      !typeValue ||
      !planValue ||
      !amountValue ||
      !phoneValue ||
      !emailValue
  ) {
      error.classList.add("block");
      return error.classList.remove("hidden");
    }
   error.classList.remove("block");
   error.classList.add("hidden");
  
  firstSlide.classList.add("hidden");
  firstSlide.classList.remove("block");
  secondSlide.classList.add("hidden");
  secondSlide.classList.remove("block");
  thirdSlide.classList.add("block");
  thirdSlide.classList.remove("hidden");
  fourthSlide.classList.add("hidden");
  fourthSlide.classList.remove("block");

  // insert values
  networkValueElement.textContent = networkValue;
  // typeValueElement.textContent = typeValue;
  planValueElement.textContent = `${planValue} ${typeValue} `;
  // dataValueElement.textContent = typeValue ? typeValue : "N/A";
  emailValueElement.textContent = emailValue ? emailValue : "N/A";
  amountValueElement.textContent = amountValue ? amountValue : "N/A";
  discountValueElement.textContent = "N/A";
  totalValueElement.textContent = amountValue ? amountValue : "N/A";



}

function showFourthSlide(e) {
  firstSlide.classList.add("hidden");
  firstSlide.classList.remove("block");
  secondSlide.classList.add("hidden");
  secondSlide.classList.remove("block");
  thirdSlide.classList.add("hidden");
  thirdSlide.classList.remove("block");
  fourthSlide.classList.add("block");
  fourthSlide.classList.remove("hidden");
  transactionAmountValueElement.textContent = amountValue ? amountValue : "N/A";

}

function changeDataType(e) {
  const data = e.currentTarget.value;
  typeValue = data;
}

function changeDataPlan(e) {
  const data = e.currentTarget.value;
  planValue = data;
}

function changeAmount(e) {
  const data = e.currentTarget.value;
  amountValue = data;
}

function changePhone(e) {
  const data = e.currentTarget.value;
  phoneValue = data;
}

function changeEmail(e) {
  const data = e.currentTarget.value;
  emailValue = data;
}

function changeBypass(e) {
  const data = e.currentTarget.value;
  bypassValue = data;
}

