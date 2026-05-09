my_form = document.getElementById("my-form");
my_form.addEventListener("submit", savebookmark);
bookmarkList = document.getElementById("list-bookmarks")


// remove item from the dom and local storage
function remove_item(url){
    var bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    for(let i=0 ;i<bookmarks.length;i++){
        if(bookmarks[i].url == url){
            bookmarks.splice(i, 1);
        break;
        }
    }
    localStorage.setItem("bookmarks",JSON.stringify(bookmarks));
    console.log(bookmarks);
    fetchBookmarks();
}



// // creating the array to save in the bookmarks
// let Bookmarks = [
// ];



function savebookmark(e){
    let siteName = document.getElementById("siteName").value;
    let siteUrl = document.getElementById("siteUrl").value; 
    // creating object
    let bookmark = {
        name:siteName,
        url:siteUrl
    };

    if(siteUrl != "" && siteName != ""){
    if(localStorage.getItem("bookmarks") === null){
        var Bookmarks = [];
        Bookmarks.unshift(bookmark);
        localStorage.setItem("bookmarks",JSON.stringify(Bookmarks));
        siteName = "";
        siteUrl = ""; 
    }
    else{
        let bookmarks = localStorage.getItem("bookmarks");
        Bookmarks = JSON.parse( bookmarks);
        Bookmarks.unshift(bookmark);     
        console.log(Bookmarks);
        localStorage.setItem("bookmarks",JSON.stringify(Bookmarks));
        //console.log(localStorage.getItem("bookmarks"));

    }
}
else{
    error = document.getElementById("err");
    error.className ="error-message";
    error.innerHTML = "<p> *Please Enter All Fields!*</p> ";
    document.getElementById("siteName").value="";
    document.getElementById("siteUrl").value="";
    setTimeout(function(){error.remove()}, 3000);
}
    e.preventDefault();
    fetchBookmarks();
}




//display bookmarks in the dom

function fetchBookmarks(){
    var bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    bookmarkList.innerHTML = "";
       for(let i = 0; i<bookmarks.length; i++){
         let name =  bookmarks[i].name;
         let url = bookmarks[i].url;
         torun = "remove_item(\""+url+"\")"
         bookmarkList.classList.add("bookmark-items");
         bookmarkList.innerHTML+=`<div> 
                                <h3>${name}</h3> 
                                <button
                                class="remove-button"
                                onclick = 
                                ${torun}>delete</button>
                                <a class="visit-button"
                                target="_blank"
                                href=${url}>visit</a>

                                </div>` ;
     }
}