// Data needed for first part of the section
console.log("*".repeat(10), "practice ", "*".repeat(10));
const restaurant = {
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

  orderStatus: function ({
    starterMenuIndex,
    mainMenuIndex,
    time,
    categoriesIndex,
    deliveryTime,
  }) {
    return `Your order includes ${this.starterMenu[starterMenuIndex]} and ${this.mainMenu[mainMenuIndex]}. 
  Order time: ${time}. 
  Categories: ${this.categories[categoriesIndex]}. 
  Estimated delivery time: ${deliveryTime}.`;
  },
  orderPizza: function (newMenu, ...rest) {
    return [newMenu, ...rest];
  },
};
const orderStatus = restaurant.orderStatus({
  time: "22:00",
  categoriesIndex: 1,
  starterMenuIndex: 2,
  mainMenuIndex: 1,
  deliveryTime: "11:00",
});

console.log(orderStatus);

//
//
//
//
//
const { name, openingHours: hours } = restaurant;

console.log(name, hours);

// to specifyt custom name use : with variable name

// const {name : resturantName ...} = resturant

// setting up a default value

console.log("Setting up default value");

const { menu: resturantMenu = [], categories } = restaurant;

console.log(resturantMenu, categories);

// mutating variables

let a = 44;

let b = 22;

const obj = { a: 3, b: 4, c: 5 };
({ a, b } = obj);

console.log(a, b);

// Nested objects
console.log("nested object");

const {
  thu: { open: O, close: C },
} = restaurant.openingHours;

console.log(O, C);

// the spread ... oparator

const firstArr = [1, 2, 3];

const secArr = [...firstArr, 4, 5, 6];

console.log(secArr);

// spread the main array

console.log(...secArr);

// combine two menus

const copyMainMenu = [...restaurant.mainMenu];

const copyStarterMenu = [...restaurant.starterMenu];

const combineMenu = [...copyMainMenu, ...copyStarterMenu];

console.log(...combineMenu);

//Iterable only array, string, map, set not Object

const str = "soyeb ahmed";

console.log(...str);

// object also iterrable

const copyRestaurant = {
  chickenMeat: ["Biryani", "Kabab", "Chicken Corma"],
  ...restaurant,
  bufellowMeat: ["Liver", "Corma", "Paya"],
};

copyRestaurant.name = "Soyeb Classico Italiano";

console.log(copyRestaurant);

// Rest oparator will packed other remaining value into one.
// Rest element must be the last elements.

const [aa, bb, ...Rest] = [1, 2, 3, 4, 5, 6, 7];

console.log(aa, bb, ...Rest);

// example from menu

const [first, , , second, ...otherItem] = [
  ...copyRestaurant.bufellowMeat,
  ...copyRestaurant.chickenMeat,
];

const getItem = [first, second, ...otherItem];

console.log(getItem);

// get weekdays

const { sat, ...weekdays } = restaurant.openingHours;

console.log(weekdays);

const weekDays = { ...weekdays };
console.log(weekDays);

//

function ss(...rest) {
  let prevValue = 0;
  for (let i = 0; i < rest.length; i++) {
    prevValue += rest[i];
  }

  return prevValue;
}
console.log(ss(1, 2, 3, 4, 5, 6));

// order pizza

console.log(...restaurant.orderPizza("sdf", "muy"));

console.log(restaurant.orderPizza("sos"));
