import { books } from "./data.js";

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

//console.log(second, first);

const [one, , two] = first;

//console.log(one, two);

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
//console.log(starter, ",", main, " this is menu order");

// Nested array destructuring means destructuring an array inside another array.
// We use nested square brackets to access elements inside a nested array.

// Example: [array, [nestedArray]]

let nestedDestructuring = ["one", "two", "three", ["wer", "cat", "man"]];

// Nested array destructuring
const [ones, , , [oneone]] = nestedDestructuring;

//console.log(ones, oneone);

// default value in nested array destructureing
// default value

// it is usefull when we get the data from API's

console.log(books);

//Destructure the books array into two variables called firstBook and secondBook.

const [book1, book2] = books;

console.log(book1.title, "and", book2.title);

//Destructure the books array into a variable called thirdBook. You must skip the first two books.

const [, , book3] = books;

console.log(book3.title, "Third book ");

/*
Below is the nested ratings array that contains two other arrays. Destructure the nested ratings arrays into two variables called rating and ratingsCount. 
In the result of your destructuring, the ratings variable should store a number 4.19, and 
the ratingsCount variable should store a number 144584.
 */

const ratings = [
  ["rating", 4.19],
  ["ratingsCount", 144584],
];

const [[, rating], [, ratingcount]] = ratings;
console.log(rating, ratingcount);

/*

Below is the ratingStars array. Destructure it into three variables called fiveStarRatings, oneStarRatings and threeStarRatings. Assign the threeStarRatings variable with a default value of 0.
*/

const ratingStars = [63405, 1808];

const [a = 0, b = 0, c = 0] = ratingStars;

console.log(a, b, c);
