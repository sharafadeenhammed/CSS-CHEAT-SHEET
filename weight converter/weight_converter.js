let grams = document.querySelector("#gram");
let kilograms = document.querySelector("#kilogram");
let ounce= document.querySelector("#ounce");
let data= document.querySelector("#data");
let input= document.querySelector("#input");
data.style.visibility = "hidden";
input.addEventListener("input",calculate);


function calculate(e){
	let num = e.target.value;
	if(num<0){
		num=0;
		input.value=0;

	}
	ounce.innerHTML=`${num*16}`;
	grams.innerHTML =`${num/0.0022046}`;
	kilograms.innerHTML=`${num/2.2046}`;
	data.style.visibility="visible";
	console.clear();
	console.log(num);
}

















