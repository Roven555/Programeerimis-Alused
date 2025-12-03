/// element selctors

const { Children } = require("react");

/*
const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

console.log(myHeading)
*/


 const fruits = document.getElementsByClassName("fruits");

 fruits [0].computedStyleMap.backgroundColor = "yellow";

 /*
 for(let fruit of fruits){
    fruit.style.backgroundColor = "yellow";
 }
    */

 /*
 Array.from(fruits).forEach(fruit => {
    fruit.computedStyleMap.backgroundColor = "yellow";
 })
 */


 const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li")

 /*
 h4Elements[0].style.backgroundColor = "yellow"
 

 for(let h4Element of h4Elements){
    h4Element.style.backgroundColor = "yellow";
 }

 for(let liElement of liElements){
    liElement.style.backgroundColor = "lightgreen"
 }
    */
/*
 Array.from(h4Elements).forEach(h4Element => {
    h4Element.style.backgroundColor = "yellow";
 }

 Array.from(liElements).forEach(liElement => {
    liElement.style.backgroundColor = "lightgreen";
 })
*/


/*
const element = document.querySelector("li");

element.style.backgroundColor = "yellow"
*/


// nodelist, queryselectorall

/*
const foods = document.querySelectorAll("li");

foods.forEach(food => {
    food.style.backgroundColor = "yellow";

});
*/

//dom navigation

/* firstelement child
const ulElements = document.querySelectorAll("ul");

ulElements.forEach(ulElement => {
    const firstChild = ulElement.firstElementChild;
    firstChild.style.backgroundColor = "yellow";
});
*/

// lastelementchild

/*
const element = document.getElementById("desserts");
const lastChild = element.lastElementChild;
lastChild.style.backgroundColor = "yellow"
*/

/*
const element = document.getElementById("apple");
const nextSibling = element.nextElementSibling;
nextSibling.computedStyleMap.backgroundColor = "yellow";
*/

// children


cosnt element = document.getElementById("fruits");
const children = element.children;

Array.from(Children).forEach(child => {
    child.style.backgroundColor = "yellow";
    )};