// String Methods Practice

const flights =
  "_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30";

// 🔴 Delayed Departure from FAO to TXL (11h25)
//                 Arrival from BRU to FAO (11h45)
// 🔴 Delayed Arrival from HEL to FAO (12h05)
//                 Departure from FAO to LIS (12h30)

////////////////////////////////////////////////////
// Coding Challenge #4
console.log("Coding Challenge #4");

// make array of flights

const flightsArr = flights.split("+");

for (i of flightsArr) {
  const [status, from, to, time] = i.split(";");
  const modifyStatus = status.replace("_", "").replaceAll("_", " ");
  const modifyTime = time.replace(":", "H");
  // console.log(status, from, to, time);

  //console.log(status.includes("Delayed"));

  const output = `${modifyStatus.startsWith("Delayed") ? "🔴 Delayed" : "Arrival"} from ${from.slice(0, 3).toUpperCase()} to ${to.slice(0, 3).toUpperCase()} ${modifyTime}`;
  console.log(output);
}
// for (const i of flightsArr) {
//   const remove_Arr = i
//     .replaceAll("_", " ")
//     .replace(";", " from ")
//     .replaceAll(";", " ");

//   const findState = remove_Arr.slice(0, remove_Arr.indexOf("from") + 5);
//   console.log(findState);

//   console.log(remove_Arr);
// }
