const fruits = [{name: "apple", color: "red", calories: 95},
                {name: "orange", color: "orange", calories: 45},
                {name: "banana", color: "yellow", calories: 55},
                {name: "coconut", color: "white", calories: 55},
                {name: "pineapple", color: "yellow", calories: 25}];

console.log(fruits);

// forEach //
/*
fruits.forEach(fruit => console.log(fruit.name))
*/

const fruitNames = fruits.map(fruit => fruit.name);

console.log(fruitNames) 