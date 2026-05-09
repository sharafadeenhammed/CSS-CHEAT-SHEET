// creating array of  of nine string literals.
const companies  = [
	{name: "company one", category: "finance", start: 1981, end: 2003}, // 1
	{name: "company two", category: "retail", start: 1992, end: 2008}, // 2
	{name: "company three", category: "auto", start: 1999, end: 2007}, // 3
	{name: "company four", category: "retail", start: 1989, end: 2010}, // 4
	{name: "company five", category: "technology", start: 2009, end: 2014}, // 5
	{name: "company six", category: "finance", start: 1987, end: 2010}, // 6
	{name: "company seven", category: "auto", start: 1986, end: 1996}, // 7
	{name: "company eight", category: "technology", start: 2011, end: 2016}, // 8
	{name: "company nine", category: "retail", start: 1981, end: 1989} // 9
];

// creating an array of number called ages

const age = [33,12,20,16,5,54,21,44,61,13,15,45,25,64,32];


// forEach
// using  forEach method.

companies.forEach(function(company){
	//console.log(company);
});


// filter
// using filter method
let canDrink  = age.filter(function(age){
	return age >=21;
});
//console.log(age);
//console.log(canDrink);

// using filter with arrow function.
 canDrink = age.filter(age => age >=21);
//console.log(age);
//console.log(canDrink);


// using filter to get retail companies.
let retailCompanies = companies.filter(function(company){
	return company.category === "retail";
});
//console.log(retailCompanies);

//getting retail companies using filte with arrow fuinction.
 retailCompanies = companies.filter(company=>company.category === "retail");
//console.log(retailCompanies);

// getting all companies that started in the 80s using filter.
let eightiesCompanies = companies.filter(function(company){
	return company.start >= 1980 && company.start < 1990;
});
//console.log(eightiesCompanies);

// getting companies that lasted ten years.
let lasteTenYears = companies.filter(function(company){
	return (company.end - company.start) >= 10;
});
console.log(lasteTenYears); 

// map
// using  array.
// using map to create an array of company names.
let companyNames = companies.map(function(company){
	return company.name;
});
//console.log(companyNames);

// using map to multiply the numbers in the age array by 2.
let multiplyAgeByTwo = age.map(function(age){
	return age*2;
}) ;
//console.log(multiplyAgeByTwo);


// sort
// using sort 
/*
sortedcompanies = companies.sort(function(c1,c2){
	return c1.start > c2.start ? 1 : -1;
}) ;
//console.log(sortedcompanies);

*/

// using sort to list the numbers in the age array in accending order.
 /*
 let sortedAges = age.sort(function(a,b){
 	return a>b ? 1 : -1; 
 });
// console.log(sortedAges);

*/


 // sorting ages in accending order without the  use of the greatersign '>'

/*
sortedAges = age.sort(function(a,b){
	return a-b;
});

//console.log(sortedAges);
*/

// reduce
//using reduce
//using reduce to add all the numbers in the age array.

let adddAllAges = age.reduce(function(total,append){
	return total+append;
},0) ;
//console.log(adddAllAges);

//using filter to find the cummulative years all the companies have lived or used.

companyYears = companies.reduce(function(a,b){
	return a+b.end-b.start;
},0) ;
console.log(companyYears);

// combining all five array method
combined = age.map(age => age*2)
			.filter((abovefourty)=> abovefourty>=40)
			.sort((a,b)=> a-b)
			.reduce((a,b)=>a+b);





console.log(combined);




