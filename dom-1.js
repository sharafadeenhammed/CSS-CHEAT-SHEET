te//examine the document object
//console.log(document.head);
//console.log(document.body);
//console.log(document.all);
//console.log(document.all[10]);
//console.log(document.images);
//console.log(document.getElementById("head"));
let a = document.getElementById("head-text");
let b = document.getElementById("main-head");
//console.log(a);
//a.textContent = "Hello";
//a.innerText = "Goodbye"; // innerText pays attention to style.
b.style.borderBottom = "3px solid #000000";
function style(){
	 let even = document.querySelectorAll("li:nth-child(even)");
	 even.forEach(a=>a.style.backgroundColor="#f4f4f4");
	 let odd = document.querySelectorAll("li:nth-child(odd)");
	 odd.forEach(a=>a.style.backgroundColor="#cccccc");
}
style();

let search_box= document.getElementById("search-box")
let item_value = document.getElementById("new-item");
let item_list = document.getElementById("item-list");
//let add_button = document.getElementById("");
let form = document.getElementById("my-form");
form.addEventListener("submit",addItem);
function addItem(e){
	e.preventDefault();
	if(item_value.value != ""){
	let li = document.createElement("li");
	li.appendChild(document.createTextNode(item_value.value));
	let del_button = document.createElement("button");
	del_button.style.backgroundColor = "red";
	del_button.style.float = "right";
	del_button.style.cursor = "pointer";
	del_button.className = "remove";
	del_button.appendChild(document.createTextNode("X"));
	li.appendChild(del_button);
	item_list.appendChild(li);
	item_value.value = "";
	style();
	}
}
form.addEventListener("click", delete_item);

function delete_item(e){
	if (e.target.classList.contains("remove")) {
		if(confirm("Delete Item !")){
			console.log(`removed \'${e.target.parentElement.textContent}`);
			e.target.parentElement.remove();
		}
	}
	style();
}

search_box.addEventListener("input",search);

function search(e){
	//glet myArray = [1,2,3,4];
	let search_value = e.target.value.toLowerCase();
	console.log(search_value);
	let item_array = item_list.getElementsByTagName("li");
	item_array = Array.from(item_array);
	//console.log(Array.isArray(item_array));
	item_array.forEach((item)=>{
		let itemText = item.firstChild.textContent.toLowerCase();
		console.log(itemText);
		if(itemText.indexOf(search_value) != -1){
			item.style.display = "block";
		}
		else{
			item.style.display = "none";	
		}
	});
	style();
}






















