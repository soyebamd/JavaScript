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
