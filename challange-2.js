console.log("Coding Challenge #4");

//underscore_case ti underscoreCase function

function camelCase(str) {
  const findUnderscore = str.indexOf("_");

  console.log(findUnderscore);

  //console.log(Boolean(findUnderscore > 0), findUnderscore);

  const firstSlice =
    findUnderscore >= 0 ? str.slice(0, findUnderscore).toLowerCase() : str;

  const secondSlice =
    findUnderscore >= 0 ? str.slice(findUnderscore + 1).toLowerCase() : "";

  const firstCapitalWorld =
    findUnderscore >= 0
      ? secondSlice[0].toUpperCase() + secondSlice.slice(1)
      : "";

  return firstSlice + " " + firstCapitalWorld;
}

//Dom

const appForm = document.getElementById("form");
const textArea = document.getElementById("inputData");

function dataFlow(e) {
  e.preventDefault();

  const textData = textArea.value;

  // convert data to array after space

  const arrData = textData.split(/[\n +/]/).filter(Boolean);

  //     console.log(arrData);

  // const arrDataTrim = arrData.trim();

  //console.log(textData.replaceAll(" ", "").replaceAll("\n", " "));

  for (let [i, data] of arrData.entries()) {
    //console.log(modifyData);
    // console.log(i);
    console.log("data length", data.length);
    console.log(i, camelCase(data).padEnd(data.length, "*".repeat(i)));
  }
}

appForm.addEventListener("submit", dataFlow);
