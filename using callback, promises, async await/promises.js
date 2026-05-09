let posts = [
    {name:"post one",body:"this is post one"},
    {name:"post two", body:"this is post two"}
];
    
// function getPost(){
//     let print = document.getElementById("post");
//     let value = "";
//     setTimeout( ()=>{
//         posts.forEach(post=>{
//             value+=`<li>${post.name}</li>`;
//         })
//         print.innerHTML = value;
//     } , 1000);
// }

// function createPost(post, callback){
//     setTimeout(()=>{
//     posts.push(post);
//     callback();
//     },3000
//     )
// }

// createPost({name:"post three",body:"this is post three"},getPost);

function getpost(){
    return new Promise(function (resolved,reject){ 
        setTimeout(function(){
            let error = false;
            if(!error){
                resolved("program resolved");
            }
            else{
                reject("an error occured running the program");
            }
        }, 2000)

    })
    }
    getpost()
    .then(function (msg){
        console.log(msg,"   - - - - printed on the \"then\" call back method");
        
    
    })
    // .then( msg => console.log(msg.toUpperCase()))
    .catch((msg) =>{ console.log(msg,"   - - - - printed on the \"catch\" call back method");
    })
    // let expiryDate = new Date("December 31, 2021 00:00:00")
    // let y = 0;
    //  let x = setInterval(function(){
    //     let print = document.getElementById("post");
    //     let time = expiryDate - new Date().getTime();
    //     let days = Math.floor(time/(1000*60*60*24));
    //     let hours = Math.floor((time%(1000*60*60*24))/(1000*60*60));
    //     let min = Math.floor((time%(1000*60*60))/(1000*60));
    //     let sec = Math.floor((time%(1000*60))/1000)
    //     print.innerHTML = "<span>"+days+" days "+hours+" Hours "+min+" minites "+sec+" seconds </span>";
    //     console.log(time);
    //     //y++;
    //     console.log(days,hours,min,sec,);
    //     // if(y>=10){
    //     //     clearInterval(x);

    //     // }
    // },1000)


console.log("current char code",String.fromCharCode(Math.floor(Math.random()*10) +48))
console.log(Math.floor(Math.random()*10)+48)


    
    

















