import { books } from "./data.js";

// object destructuring

// use {} to destructure
console.log("*".repeat(10), "Main Object ", "*".repeat(10));

console.log(books);

/*2.1﻿
Destructure the first book object from the books array into variables called title, author and ISBN. */

const { title, author, ISBN } = books[0];

console.log(title, author, ISBN);

/*2.2﻿
Each book object has the keywords property. Destructure the first book object from the books array into a variable called tags. The tags variable should be assigned with the value of the keywords property. */

const { keywords: tags } = books[0];

console.log(tags);

/*
2.3﻿
The seventh book from the books array is missing the programmingLanguage property. Destructure the seventh book object (books[6]) into variables called language and programmingLanguage. Assign the programmingLanguage variable with a default value of 'unknown'.
 */

const {programmingLanguage: } = books[6]