// const myArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// console.log(myArr[myArr.length - 10]);

// const newMember = myArr.push("44");

// console.log(newMember);

// console.log(myArr[myArr.length - 1]);

// const car = {
//   name: "Maruti",
//   model: "Wow",
// };

// car.make = "1923";
// car.model = "Fire";

// console.log(car);

// const jonas = {
//   firstName: "Jonas",
//   lastName: "Schmedtmann",
//   birthYear: 1991,
//   job: "teacher",
//   friends: ["Michael", "Peter", "Steven"],
//   hasDriversLicense: true,

//   calcAge: function (birthYear) {
//     return `Hi ${this.firstName} your age is ${2037 - birthYear}`;
//   },
// };

// console.log(jonas.calcAge(1982));
// debugger;
/* Write your code below. Good luck! 🙂 */
const john = {
  fullName: "John",
  mass: 25,
  height: 29.25,
  calcBMI: function () {
    return this.mass / (this.height * this.height);
  },
};

const mark = {
  fullName: "Mark",
  mass: 25,
  height: 29.25,
  calcBMI: function () {
    return this.mass / (this.height * this.height);
  },
};

john.bmi = john.calcBMI();

mark.bmi = john.calcBMI();

const whoWin =
  john.bmi > mark.bmi
    ? `${john.fullName}'s BMI ${john.bmi} is higher than ${mark.fullName}'s ${mark.bmi}!".`
    : ` ${mark.fullName}'s ${mark.bmi} is higher than ${john.fullName}'s BMI ${john.bmi}!".`;

console.log(whoWin);

console.log("wer");

// for (let i = 0; i < 15; i++) {
//   console.log(i);
// }

//Use search url params - new URLSearchParams()
// https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/get

//http://127.0.0.1:8080/?name=Jonathan&age=18

const search = new URLSearchParams(document.location.search);

/* use the get method to get the search key and value */

const name = search.get("name");

const params2 = new URLSearchParams("foo=1&bar=2");

console.log(params2);

const ss = document.querySelector(".row");

document.addEventListener("click", function () {
  console.log("its works");
});

// const a = "Jonas";

// first();

// function first() {
//   const b = "Hello!";
//   second();

//   function second() {
//     const c = "Hi!";
//     third();
//   }
// }

// function third() {
//   const d = "Hey!";

//   console.log(d + c + b + a);
// }

// this keyworld

const student = {
  firstName: "Shahzan",
  lastName: "Ahmed",
  age: 18,
  course: "JavaScript",
  marks: [85, 90, 78],

  // Get full name
  getFullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },

  // Get student details
  getDetails: function () {
    console.log(`Name: ${this.getFullName()}`);
    console.log(`Age: ${this.age}`);
    console.log(`Course: ${this.course}`);
  },

  // Calculate average marks
  getAverage: function () {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  },

  // Update course
  changeCourse: function (newCourse) {
    this.course = newCourse;
  },
};

const student2 = {
  firstName: "Soyeb Ahmed",
};

student2.changeCourse = student.changeCourse;
student2.changeCourse("React Dev");

console.log(student2);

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
