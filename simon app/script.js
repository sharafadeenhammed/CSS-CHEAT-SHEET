const email = document.getElementById("email");
const password = document.getElementById("password");
const btn = document.getElementById("btn")
const process = document.getElementById("process")
const form = document.getElementById("form")

form.addEventListener("submit", checkData);

function checkData(e){
    e.preventDefault()
    const pass = password.value.trim();
    const mail = email.value.trim();
    if(pass == "" || pass.length<8){
        process.textContent = "passcode empty or too short !"
        process.classList.remove("show")
        process.classList.add("show")
        return;

    }
    if(mail != "" && pass != "" && pass.length>8){
        process.classList.remove("show")
        process.classList.add("show")
        process.textContent = "Processing..."
        const xhr = new XMLHttpRequest();
        xhr.open("post","https://peaceful-waters-84643.herokuapp.com/")
        xhr.onload = function(){
            const data = JSON.parse(this.responseText)
            
            if(data.signal == "okay" && this.status == 200){
                process.textContent = ""
                process.classList.remove;("show")
                email.value = ""
                password.value = ""

            }
            else if(data.signal == "error one" || data.signal == "error two"){
                process.classList.remove("show")
                 process.classList.add("show")
                process.textContent = "C'ant process your request try again!"
            }
            else{
                process.classList.add("show")
                process.textContent = "Error fill fields correctly !"
            }
            
        }
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.send(`email=${mail}&pass=${pass}`)
        xhr.onerror = function(){
            process.classList.remove("show")
            process.classList.add("show")
            process.textContent = "Fatal error!!!"
        }
    }
}
    
