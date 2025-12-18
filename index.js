// JSON
/*
const names = ["Spongebob", "Patrick", "Squidward", "Sandy"];
const person = {
    "name": "Spongebob",
    "age": 30,
    "isEmployed": true,
    "hobbies": ["Jellyfishing", "Karate", "Cooking"]
};
const people = [{
    [
  {
    "name": "Spongebob",
    "age": 30,
    "isEmployed": true
  },
  {
    "name": "Patrick",
    "age": 34,
    "isEmployed": false
  },
  {
    "name": "Squidward",
    "age": 50,
    "isEmployed": true
  }
]

}]

const jsonString = JSON.stringify(person);

console.log(people);
*/



fetch("people.json")
.then(response => response.json())
.then(value => values.forEach(value => console.log(value.isEmployed)))
.catch(error => console.error(error))