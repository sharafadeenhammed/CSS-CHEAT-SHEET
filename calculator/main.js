// selrecting elements from the dom
let problem = document.getElementById("problem");
let answer = document.getElementById("result");
let clr = document.getElementById("clr");
let del = document.getElementById("del");
let equ = document.getElementById("equal");
let value = 0;
let display = 0;
problem.innerHTML = display;
let button = document.getElementById("button"); 
button.addEventListener("click",calculate);
clr.addEventListener("click",clear);
del.addEventListener("click",remove);
equ.addEventListener("click",equal);
function calculate(e){
	let className = e.target.classList.contains("btn");
	// console.log(className);
	let displaValue = "";

	if(className){
		console.log(e.target.value);
		if(value == "" || value == 0){
			value = e.target.value.toString();
		}
		else{
			value += e.target.value.toString();
		}
		problem.innerHTML = value;
		let finalValue = eval(value);
		// answer.innerHTML = "";
		answer.innerHTML = finalValue;
		console.log(value);
		console.log(finalValue);
	}
}
// console.log("hello");

function clear(e){
	answer.innerHTML = "";
	problem.innerHTML = 0;
	displaValue = "";
	finalValue = ""
	value = "";
}
function remove(e){
	value = value.toString().split("").slice(0,-1).join("")
	let finalValue = eval(value);
	if(finalValue != undefined){
	problem.innerHTML = value;
	answer.innerHTML = finalValue;
	}
	else{
		value = 0;
		finalValue = 0;
		problem.innerHTML = value;
		answer.innerHTML = "";
	}

	}

function equal(e){
	let finalValue = eval(value);
	value = finalValue;
	problem.innerHTML = finalValue;
	answer.innerHTML = "";
	console.log(value);	  

}