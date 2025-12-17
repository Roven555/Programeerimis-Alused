//nodelist

/*
let buttons = document.querySelectorAll(".myButtons");


console.log(buttons)

// add hyml css properties

buttons.forEach(button => {
    button.style.backgroundColor = "green";
    button.textContent += "l";
})

// event listener

buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.style.backgroundColor = "tomato";
    })
})
    */
/*
let buttons = document.querySelectorAll(".myButtons");

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.style.backgroundColor = "hsl(205, 100%, 60%)";
    });
});

buttons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.style.backgroundColor = "hsl(205, 100%, 60%)";
    });
});
*/

// add an element

let newButton = document.createElement("button"); //step 1

newButton.textContent = "Button5"; //step 2
newButton.classList = "myButtons";
document.body.appendChild(newButton); //STEP 3