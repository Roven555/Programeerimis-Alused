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


/*
fetch("people.json")
.then(response => response.json())
.then(value => values.forEach(value => console.log(value.isEmployed)))
.catch(error => console.error(error))
*/


/*
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(response => {
    if (!response.ok) {
      throw new Error("could not fetch resource");
    }
    return response.json();
  })
  .then(data => console.log(data.id))
  .catch(error => console.error(error));
  */




  async function fetchData(){

    try{

const pokemonName = document.getElementById("pokemonName").value.toLowerCase();


        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok){
            throw new Error("Could not fetch resource");

        }
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";

    }
    catch(error){
        console.error(error);
    }
  }