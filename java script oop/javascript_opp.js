// creating string as a premitive data type and as an object.

const s1 = "hello"; // s1 is a premitive string data type;
//console.log(typeof s1);


const s2 = new String("hello"); //s2 is an object data.
//console.log(typeof s2);

// using strig literals.
// creating an object literals.
let book1 = {
	name:"book one",
	author:"brad traversy",
	year: 2013,
	getYear: function(){
		return this.year;
	}
};
//console.log(book1);


// creating another object literals 
let book2 = {
	name:"book two",
	author:"sharafadeen hammed",
	date :2016,
	getYear: function(){
		return this.date;
	}


};

//console.log(book2);


// constroctor function.
// using constructor function to create objects
function book(title,author,year){
	this.title = title;
	this.author = author;
	this.year = year;
	this.getsummary = function(){
		return `${this.title} is written by ${this.author} in year ${this.year}`
	}
}
//console.log(book1.getsummary()); 
//console.log(book2.getsummary());


// prototype
// using prototype as in adding prototype to a consteoctor function.
function books(title,author,year){
	this.title = title;
	this.author = author;
	this.year = year;
}

books.prototype.getsummary = function(){
		return `${this.title} is written by ${this.author} in year ${this.year}`;
	}

books.prototype.getAge = function(){
	return `${this.title} is ${new Date().getFullYear() - this.year} old` ;

	}
books.prototype.revised= function(year,revised){
	this.year = year;
	this.revise = revised; 
}



book1 = new books("book one", "john doe", 2013);
book2 = new books("book two","hammed segun", 2018);
book1.getsummary()

// console.log(book1.getsummary()); 
// console.log(book2.getsummary());
// console.log(book1.getAge()); 
// console.log(book2.getAge());

//console.log(book1); 
//book1.revised(2020,true);
//book1.greetings = "hello";
// console.log(book1);
//console.log(book1);


// inheritance.
function magazine(title,author,year,month){
	books.call(this,title,author,year);
	this.month = month;
}
//inherit prototype
magazine.prototype = Object.create(books.prototype);

// instantiate magazine object.
mag1 = new magazine("mag one","john doe",2018,"jan")
// console.log(mag1);
// console.log(mag1.getsummary());
// changing the name of the constructor to magazine instead 
magazine.prototype.constructor = magazine;



// creating object of protos
 






















































