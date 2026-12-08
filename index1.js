console.log("continue learning javascript");

console.log("new Map()");

const studentDetails = new Map([
  ["Name", "Soyeb Ahmed"],
  ["Age", 25],
  ["Email", "soyeb@example.com"],
  ["City", "Delhi"],
  ["Course", "React JS"],
  ["Qualification", "Graduate"],
  ["IsEnrolled", true],
  ["Skills", ["HTML", "CSS", "JavaScript", "React"]],
]);

console.log(studentDetails);

// Data needed for first part of the section
const restaurantObject = {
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

console.log("Get object array");
for (const i of Object.entries(restaurantObject.openingHours)) {
  console.log(i);
}

// convert object to map()

const objToMap = new Map(Object.entries(restaurantObject.openingHours));

console.log(objToMap);

//console.log(restaurantObject.get("categories"));

const question = {
  question: "What is the best programming language in the world?",
  1: "C",
  2: "Java",
  3: "JavaScript",
  correct: 3,
  true: "Correct 🌟",
  false: "Try again!",
};

console.log(question);

const quetionMao = new Map(Object.entries(question));

const askQuetion = quetionMao.get("question");

console.log(askQuetion);

const correctAnswer = 3;

const isTrue = quetionMao.get("correct") === correctAnswer;

console.log(isTrue);

console.log(quetionMao.get(String(isTrue)));

// convert map to array

const newArr = [...quetionMao];

for (const [key, value] of newArr) {
  console.log(key, value);
}

console.log(newArr);

const gameEvents = new Map([
  [17, "⚽ GOAL"],
  [36, "🔁 Substitution"],
  [47, "⚽ GOAL"],
  [61, "🔁 Substitution"],
  [64, "🔶 Yellow card"],
  [69, "🔴 Red card"],
  [70, "🔁 Substitution"],
  [72, "🔁 Substitution"],
  [76, "⚽ GOAL"],
  [80, "⚽ GOAL"],
  [92, "🔶 Yellow card"],
]);

//Create an array 'events' of the different game events that happened (noduplicates)

console.log(gameEvents);

const objectValue = [...gameEvents.values()];

console.log(objectValue);

console.log("no duplicate", [...new Set(objectValue)]);

// 2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.

const removeEntry = gameEvents.delete(64);

console.log("updated value", gameEvents);

// 3. Compute and log the following string to the console: "An event happened, on
// average, every 9 minutes" (keep in mind that a game has 90 minutes)

const findAvg = Object.entries(gameEvents);

let setAvg = 90;
let gameLength = [...gameEvents].length;

console.log(
  `An event happened, on average, every ${setAvg / gameLength} minutes`,
);

/*

Loop over 'gameEvents' and log each element to the console, marking
whether it's in the first half or second half (after 45 min) of the game, like this:
[FIRST HALF] 17: ⚽ GOAL

*/

for (const [key, value] of gameEvents) {
  console.log(
    key <= 45 ? `FIRST HALF ${key}: ${value}` : `Second HALF ${key}: ${value}`,
  );
}

// string

console.log("String");

const airoplane = "Tap to play";

// console.log(airoplane.length);
// console.log(airoplane.indexOf("p"));
// console.log(airoplane.lastIndexOf("y"));

// console.log(airoplane.slice(3));
// console.log(airoplane.slice(3, 3));

console.log(airoplane.slice(3, -3));

function findSpace(name) {
  const getHyphen = name.slice(0, name.indexOf("_"));
  console.log(getHyphen);
}

findSpace("soyeb_ahmed");

// use case to convert string to lower case and upper case
console.log("Use case");
const name = "soYEb aHmEd"; //Soyeb Ahmed

const nameLowerCase = name.toLowerCase();

console.log(nameLowerCase);

const fixCase = nameLowerCase[0].toUpperCase() + nameLowerCase.slice(1);

const secondFix =
  nameLowerCase[nameLowerCase.indexOf(" ") + 1].toUpperCase() +
  nameLowerCase.slice(nameLowerCase.indexOf(" ") + 2);

const result = fixCase.slice(0, fixCase.indexOf(" ") + 1) + secondFix;

console.log("is work", result);

console.log("Practice");
console.log("soyeb ahmed".slice(0, -5)); // it will cut from before 's' to after 'b'

console.log(" soyeb ahmed is    great ".trim()); //Removes spaces from both ends beigning and end.

console.log("Soyeb Ahmed".charAt(3)); //	Returns character at a given index.

console.log("i am in the bus".length); // will give array length including spaces

console.log(Array.from("soyebahmed"));

console.log("cleaning for API input");

console.log("  SOYEB@GMAIL.COM  ".toLowerCase().trim());

console.log("Topic: Searching string methods");

console.log("1. indexOf()");
console.log("Soyeb Ahmed".indexOf("m")); //8

console.log("2. lastIndexOf()");
console.log("Soyeb Ahmed".lastIndexOf("m")); //8

console.log("3. includes");
console.log("Soyeb Ahmed".includes("e")); // return boolean value true or false

console.log("4. startsWith");
console.log("Soyeb Ahmed".startsWith("S")); // Checks beginning of string.

console.log("5. endsWith");
console.log("Soyeb Ahmed".endsWith("d")); // Checks beginning of string.

console.log("6. search");
console.log("woyebAhmed@gmail.com".search("@")); // Searches using a regular expression.

console.log("7. match");
console.log("soyebAhmed@gmail.com".match(/[a-z]+/g)); // Searches using a regular expression.

console.log("8. matchAll");
console.log("soyebAhmed@gmail.com".matchAll(/[a-z]+/g)); // Searches using a regular expression.

console.log("9. replace");
console.log("woyebAhmed@gmail.com".replace("w", "s")); // Searches using a regular expression.

console.log("10. replaceAll");
console.log("woyebAhwed@gmail.cwm".replaceAll("w", "s")); // Searches using a regular expression.

// make a slug

const productName = "Premium Cotton T Shirt";

const lowercase = productName.toLowerCase().replaceAll(" ", "-");
console.log(lowercase);

//5. Splitting and combining strings

console.log("11. Splitting and combining strings");

console.log("Splits a string into an array.");

console.log("Soyeb Ahmed Boss".split(" ")); // 	Splits a string into an array.  ['Soyeb', 'Ahmed', 'Boss']

console.log("Concat");
console.log("Soyeb Ahmed Boss".concat(" ", "Great!")); // 	Joins two or more strings.

console.log("Concat");
console.log("Soyeb Ahmed Boss".concat(" ", "Great!")); // 	Joins two or more strings.

//repeat(3)
console.log("Soyeb Ahmed Boss".concat(" ", "Great!", " ").repeat(3)); // 	Joins two or more strings.

//Example of padding a string with padStart() and padEnd()
console.log("12. Example of padding a string with padStart() and padEnd()");
console.log("Soyeb".padStart(10, " ")); // 	Pads a string with a specified string (multiple times) from the start.
console.log("Soyeb".padEnd(10, " ")); // 	Pads a string with a specified string (multiple times) from the end.
console.log("Soyeb".padStart(10, "*"));

console.log("hide credit card info and show only 4 last char");

function creditCardMask(n) {
  if (n.length < 16) {
    console.log("card must be 16 digit");
    return false;
  }

  const crNumber = (n + "").replaceAll(" ", ""); // first convert to string
  const crNumberSlice = crNumber.slice(-4);
  const crNumberMask = crNumberSlice.padStart(crNumber.length, "*");
  return crNumberMask;
}

console.log(creditCardMask("1222 1212 1212 1212"));

console.log(creditCardMask(1234567891474154));

console.log("Repeat");

console.log(
  "The weather is bad so no airoplane ---- ".repeat(3).replace(/ ---- $/, ""),
);
