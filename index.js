/// element selctors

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

