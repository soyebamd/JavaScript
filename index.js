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

// short circuiting

console.log("-----SHORT CIRCUITING-----");

console.log("--- || ---- oparator");

// it will take first true value and  stop code excutions

// short circuting will find boleand value true or false

console.log("short circuting will find boleand value true or false");
console.log(undefined || 0 || "" || null || "jonas" || 23);
console.log("-----");

// result jonas becouse it find it try

const firstValue = 0;

const result = firstValue || "Soyeb ahmed";

console.log(result);

// && oparator

console.log(
  "&& oparator will find first falsy value. if find true it will skip to next",
);
console.log("--- && ---");

console.log(3 && "jonas");

console.log("hello" && 23 && null && "jonas"); // null

const resturantMember = 10;

resturantMember && console.log("serve the food");

console.log("--------------");

// ??  is null and undefine Not 0 or ''

console.log("---- ?? (Nulish oparator) ----");

const price = 0;

console.log(price || "you have good value of price"); // wrong

console.log(price ?? "you have good value of price"); // right

console.log(price ? price : "your cart is empty");

// Logical assignment operators

console.log("---Logical assignment oparators---");

// if the variable is falsy then assing a variable and value in logical oparator

const car1 = {
  name: "Mustung",
  price: 10,
  modelName: "x-ere2",
};

const car2 = {
  name: "Maruti",
};

const car3 = {
  name: "Ferrari",
  price: 0,
  modelName: "f-ere2",
};

car1.price ||= 20;
car2.price ||= 20;
car3.price ??= 30; // use nulish oparator to show the default true price of 0 or ''
// Nulish = null +  undefined
console.log("car 1 price ", car1.price);

console.log("car 2 price ", car2.price);

console.log("car 3 price ", car3.price);

// && nulish oparator

console.log("&& nulish oparator", (car2.modelName &&= "Mustoun-x998")); // undefine

console.log("---Logical and assginment oparator---");

const playersArr = [
  "Neuer",
  "Pavard",
  "Martinez",
  "Alaba",
  "Davies",
  "Kimmich",
  "Goretzka",
  "Coman",
  "Muller",
  "Gnarby",
  "Lewandowski",
];

for (const ss of playersArr) {
  console.log(ss);
}

for (const ss of playersArr.entries()) {
  console.log(ss);
}

//destructt arra
for (const [key, value] of playersArr.entries()) {
  console.log(key + 1, value);
}

//object looping via Object.entries, Object.keys, Object.values

console.log(
  "--- object looping via Object.entries, Object.keys, Object.values ---",
);

// object.values works in same way like Object.keys

// Data needed for first part of the section
const restaurant2 = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Italy",
  categories: ["Italian", "Pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
};

const openinghours = Object.keys(restaurant2.openingHours);

console.log(openinghours);

let totalOpeningDay = openinghours.length;

let day = "";

for (const openingDays of openinghours) {
  day += openingDays + ", ";
}

console.log(`Resturant open ${totalOpeningDay} day in ${day.slice(0, -3)}`);

let getFullEntries = Object.entries(restaurant2.openingHours);

console.log(getFullEntries);

for (const [key, { open, close }] of getFullEntries) {
  console.log(key, open, "----", close);
}

//Set

const orderSet = new Set([
  "haleem",
  "biryaani",
  "biryaani",
  "biryaani",
  "payaa",
  "corma",
  "corma",
  "roti",
  "roti",
  "roti",
]);

console.log(orderSet); // will return uniqe and irritable items

//retrive values

for (const i of orderSet) {
  console.log(i);
} // looping is possible just like array

console.log(orderSet.size);

console.log(new Set("soyeb ahmed"));

// if need array from the set

const Arr = [...new Set(["a", "b", "c", "d"])];

console.log(Arr);

// inersections
console.log("Set intersection");
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

const newSet = setA.intersection(setB);

console.log(newSet);

const newSetArray = [...new Set(newSet)];

console.log(newSetArray);

console.log("Set difference"); // only take value that not available in  set 2

console.log(setA.difference(setB));

console.log("Set union"); // get unique value from  both sets

console.log(setA.union(setB));
