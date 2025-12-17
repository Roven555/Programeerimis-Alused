// classlist
/*
const myButton = document.getElementById("myButton");

myButton.addEventListener("mouseover", event => {
    event.target.classList.add("hover");
});


myButton.addEventListener("mouseout", event => {
    event.target.classList.remove("hover");
});
*/

const myH1 = document.getElementById("myH1");
const myButton = document.getElementById("myButton");

myH1.classList.add("enabled")
myButton.classList.add("enabled");

const myButton = document.getElementById("myButton");

myButton.classList.add("enabled");
myH1.addEventListener("click", event => {

if(event.target.classList.contains("disabled")){
    event.target.textContent += "ss";

}
else{
    event.target.classList.replace("enabled", "disabled");
}


    event.target.classList.replace("enabled", "disabled");
});



myButton.addEventListener("click", event => {

if(event.target.classList.contains("disabled")){
    event.target.textContent += "ss";

}
else{
    event.target.classList.replace("enabled", "disabled");
}


    event.target.classList.replace("enabled", "disabled");
});