// destructuring extract values from arrays and objects, then assign them to variables in a convenitent way



const person1 = {
    firstName: "Spongebob",
    lastName: "SquarePants",
    age: 30,
    job: "Fry Cook",
}

const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: 34,
 }

 const {firstName, lastName, age, job} = person1;

 console.log(firstName);
 console.log(lastName);
 console.log(age);
 console.log(job);
