document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("testimonyForm");

if(form){
form.addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let message = document.getElementById("message").value;

let container = document.getElementById("testimonyList");

let div = document.createElement("div");
div.style.background = "white";
div.style.padding = "15px";
div.style.marginBottom = "10px";
div.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
div.innerHTML = "<strong>" + name + "</strong><p>" + message + "</p>";

container.appendChild(div);

alert("Testimony submitted! (Backend approval coming later)");
form.reset();
});
}

});


// ✅ Social Media Copy Function
function copyLink(id) {
    let copyText = document.getElementById(id);

    if(copyText){
        copyText.select();
        copyText.setSelectionRange(0, 99999);
        navigator.clipboard.writeText(copyText.value);
        alert("Link copied successfully!");
    }
}