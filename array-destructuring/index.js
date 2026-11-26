// ARRAT DESTRYCTRUBG

let first = ["one", "two", "three", ["wer", "cat", "man"]];
let second = ["four", "five", "six"];

//method one
const [ffirst, fSec] = [second, first];

//console.log(ffirst);

//medthod tow

//create a temporary vairable

let tmp = first;

first = second;

second = tmp;

console.log(second, first);

const [one, , two] = first;

console.log(one, two);

const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Italy",
  categories: ["Italian", "Pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  order: function (starter, main) {
    return [this.starterMenu[starter], this.mainMenu[main]];
  },
};

// shoud be return an array to show the result of order.
const [starter, main] = restaurant.order(2, 1);
console.log(starter, ",", main, " this is menu order");

// Nested array destructuring means destructuring an array inside another array.
// We use nested square brackets to access elements inside a nested array.

// Example: [array, [nestedArray]]

let nestedDestructuring = ["one", "two", "three", ["wer", "cat", "man"]];

// Nested array destructuring
const [ones, , , [oneone]] = nestedDestructuring;

console.log(ones, oneone);

// default value in nested array destructureing
// default value

// it is usefull when we get the data from API's

const [
  animal1 = "Default",
  animal2 = "Default",
  animal3 = "Default",
  animal4 = "Default",
  animal5 = "Default",
  animal6 = "Default",
] = ["Cat", "Dog", "Lion"];

console.log(animal1, animal2, animal3, animal4, animal5, animal6);
