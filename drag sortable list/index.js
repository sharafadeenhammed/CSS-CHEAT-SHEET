const dragable_list = document.getElementById("dragable-list");

const button =document.getElementById("check-btn");

button.addEventListener("click", checkOrder)


const people = [
    "jeff bezos",
    "bill gates",
    "warren buffet",
    "bernard arnault",
    "carlous slim helu",
    "amanaio ortega",
    "larrry elliison",
    "mark zuckerberg",
    "micheal bloomberg",
    "larry page"
]

// store the list item
const listItems = []
let dragStartIndex;
let dragStopIndex;

createList();

function createList(){
    [...people]
    .map((person)=>{
        return{
            person,
            id:Math.random()
            }})
    .sort((a,b)=> a.id-b.id)
    .map((person)=> person.person)
    .forEach((person,index)=>{
        let li = document.createElement("li");
        li.setAttribute("data-index", index.toString());
        li.innerHTML = `
                        <span>${index+1}</span>
                        <div class=draggable draggable="true">
                            <p class="person-name">
                                ${person}
                            </p>
                        </div>
                        `
        listItems.push(li)
        dragable_list.appendChild(li)
        
    })    
    bindEventListeners()
}



// swap item 
function swapItem(from,to){
    const itemOne = listItems[from].querySelector(".draggable");

    const itemTwo = listItems[to].querySelector(".draggable");
    // console.log(itemOne,itemTwo)

    listItems[from].appendChild(itemTwo);
    // console.log(listItems[from])
    listItems[to].appendChild(itemOne);
    // console.log(listItems[to])
}




// drgag start
function dragStart(e){
    // console.log("drag start",e.target);
    dragStartIndex = this.closest("li").getAttribute("data-index");
}


// drgag Over
function dragOver(e){
    e.preventDefault();
     // console.log("drag over",e.target);
     this.classList.add("over");
}


// drgag Enter
function dragEnter(e){
    // console.log("drag enter",e.target);
    this.classList.add("over");
}


// drgag Leave
function dragLeave(e){
    // console.log("drag leave",e.target)
    this.classList.remove("over");
}


// drgag Drop
function dragDrop(e){
    this.classList.remove("over");
    dragStopIndex = this.closest("li").getAttribute("data-index");
    swapItem(dragStartIndex,dragStopIndex);
}


function bindEventListeners(){
    const draggables = document.querySelectorAll(".draggable")

    const dragListItems = document.querySelectorAll(".draggable-list li");


    draggables.forEach((draggable)=>{
        draggable.addEventListener("dragstart",dragStart);
    })


    dragListItems.forEach((dragListItem)=>{
        dragListItem.addEventListener("drop",dragDrop)

        dragListItem.addEventListener("dragover",dragOver)

        dragListItem.addEventListener("dragenter",dragEnter)

        dragListItem.addEventListener("dragleave",dragLeave)

        dragListItem.addEventListener("drop",dragDrop)
    }) 

}


function checkOrder(){
    people.forEach((item,index)=>{

        if(item == listItems[index].querySelector(".person-name").innerText){
        listItems[index].classList.add("right")
        listItems[index].classList.remove("wrong")
        }
        else{
        listItems[index].classList.add("wrong")
        listItems[index].classList.remove("right");
        }
    })
}