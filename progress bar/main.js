const progress = document.getElementById("progress")

function fill(value){
    progress.value = value;
}
console.log(progress.value);
let data =[];

for(let a = progress.value;a<=100;a++){
    setTimeout(()=>{
        progress.value = a;
        console.log(progress.value);
    },400)
}