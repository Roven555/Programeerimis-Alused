// create element

const newH1 =document.createElement("h1");

//step 2 addd attributes properties

newH1.textContent = "I like pizza!";
newH1.id = "myH1";
newH1.style.color = "tomato";
newH1.style.textAlign = "center";



//step 3 append element to dom
/*
document.body.append(newH1);
*/
//document.body.prepend(newH1);
//document.getElementById("box1").append(newH1);
document.getElementById("box1").prepend(newH1);

const box2 = document.getElementById("box2");
document.body.insertBefore(newH1, currentElement)


//remove html element
