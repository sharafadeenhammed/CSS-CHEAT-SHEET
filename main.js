// strings and srings methods

const s  = "hello world";
console.log(s.toUpperCase());// the method toUpperCase() converts all letters to upper case
console.log(s.toLowerCase());// the method toLowerCase() converts all letters to lower case
console.log(s.substring(0,5));// the method substring() returns a string.
const a = "the ,humanitarian ,process  ,of the ,world";
console.log(a.split(' ,')); // the method split return an a list of array and it taken ina aparameter of where to split up the string in our case its a space and a coma becausse that is what we used in between the string in variable 'a'. 

// arrays is the type of data container that can hold multiple values and data types.
// crearting arrays using arrays constructor.
const numbers = new Array(1,2,3,4,5);
console.log(numbers);
// creating arrays normally.
const fruits = ['apples','oranges','pears',1,2,3,1];
console.log(fruits);
// console.clear();
// the method push() adds value to an array and it takes in the value of ehat you eant to add as its argument example is as below.
fruits.push('strawberries');
// the output of the array list will include the arugument passed onto the push() method.
console.log(fruits);
// the method pop() removes the last value inside an array example is as below.
fruits.pop();
// the output will be msssing the last element of the array in our case it will be the strawbrry.
// console.clear();
console.log(fruits);
// and if you want to check is a simethins uis an array like wanting to confirm if a variable is ana array the we use the methods Array.isArray() and you wil have to pass in the variable you want to check if it is an array, which returns a boolean value. example is as below, whuich also.
console.log(Array.isArray(fruits));
// to get the index of a certain value in an array you use the method indexOf() which return the index value of the value passe din as its argument. example is as below.
console.log(fruits.lastIndexOf(1));  

// object literals. <<<>>> object literals are basically  key value pairs. example is as shown below.
// console.clear();

const person = {
	firstName:'hammed',
	lastName:'sharafadeen',
	hobbies:['coding','internet','music'],
	age:26,
		address:{
			street:'50 main st',
			city:'boston',
			state:"MA"
		}
}
person.email = 'sharafadeenhammed@gmail.com';
console.log(person); 
// console.clear();
// destrcturing with literal object. example is a s below
const{hobbies,firstName,lastName, address:{city}} = person;
console.log(hobbies[2],firstName,lastName, city);
// console.clear();
myArray = [

	{
		id:1,
		text:"take out trash",
		isCompleted:true
	},
	{
		id:2,
		text:"metting with boss",
		isCompleted:true
	},
	{
		id:3,
		text:"dentist appt",
		isCompleted:false
	}


]
// using for loop to lop through an array
for(i=0; i<myArray.length;i++){
// console.log(myArray[i]);
}
// using the let of loop to loop through an array.
for(let i of myArray){
	console.log(i);
	// console.clear();
}
// using high order array methods.
// examples of high order array.
// forEach, map, filter.
// using the forEach method.
myArray.forEach(function(i){
	//console.log(i.text);
}) ;
//using the map method on array
 newArrayfromMAp=myArray.map(function(i){
 	return i.text;
 });
// console.log(newArrayfromMAp);
// using the filter method.
newarrayfromFilter = myArray.filter(function(i){
	return i.isCompleted === true;
}).map((i)=>i.text);
// 
// conditional statement
// using if statement else and else if. 
const x = 10;
if (x == 10) {
	//console.log('\'x\' equals  10');
} 
else if(x > 10){
	//console.log('x is greater than 10');	
}
else{
	//console.log('x is less than 10');
}
//using tenary operator

let color = x>0? "green":"red";
//console.log(color);// in our case the value of the color will be red since the expression x>10 results is a false.

// using the switch statement 
switch(color){
	case"red":
	console.log("the color is red");
	break;
	case"green":
	console.log("the color is green");
	break;
	default:
	console.log("the color is not red or green");
	break;

}
	// console.clear();
// creating and usng functions
function addition(num1=0,num2=0){
	return num1+num2;

}
//console.log(addition(5,6));
// creating and using arrow funtion with 
// arrow function with multiple statement.
const arrow_function =(num1,num2)=>num1+num2;
//console.log(arrow_function(7,7));
// creating and using constructor function/object
function people(firstName,lastName,dob){
	this.firstName = firstName;
	this.lastName = lastName;
	this.dob = new Date(dob);
	// creating and using function inside this object.
	this.getbirthyear=function(){
		return this.dob.getFullYear();
	}
}

const person1 = new people('sharafadeen','hammed','10-20-2020'); 
const person2 = new people('precious','ajaino','20-10-2020')
console.log(person1.firstName,person1.lastName);
console.log(person1.getbirthyear());
// i intentionally skiped the prototype,class,the constructor function.
// selecting element from the dom.
//  now what i want to do is replicate what traversy did on his video i watched.

let form = document.querySelector("#form");
let username = document.querySelector("#username");
let message = document.querySelector("#prompt");
let email= document.querySelector("#email");
let button = document.querySelector("#btn");
let ul= document.querySelector("#users");
 form.addEventListener("submit",run);

function run(e){
	e.preventDefault();
	if(username.value === "" || email.value=== ""){
		message.classList.add("err");
		message.innerHTML = " <h1>please enter all  fields</h1>";
		setTimeout(()=>message.remove(),3000);

	}
	else{
		let li = document.createElement("li");
		li.appendChild(document.createTextNode(`${username.value} : ${email.value}`));
		ul.appendChild(li);

		// clearing the fields.
		
		username.value ="" ;
		email.value ="";


	}
}




const counter = (function counter() {
	let value = 0;
	return {
	  getValue: function() {
		return value;
	  },
	  changeBy: function(k) {
		value += k;
	  },
	}
  })();




