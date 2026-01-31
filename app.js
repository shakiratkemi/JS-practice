//Current Date and Time.
const currentDate = new Date();
const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const dayOfWeek = daysOfWeek[currentDate.getDay()];
console.log(`Today is ${dayOfWeek}.`);

const hours = currentDate.getHours();
const minutes = currentDate.getMinutes();
const seconds = currentDate.getSeconds();
const getTimeHours = function (hours) {
  return hours >= 12 ? "PM" : "AM";
};
const showHours = hours % 12 || 12;
const ampm = getTimeHours(hours);
console.log(`Current time is ${showHours} ${ampm} : ${minutes} : ${seconds}`);

const currentDay = currentDate.getDate();
const currentMonth = currentDate.getMonth() + 1;
const currentYear = currentDate.getFullYear();
console.log(`${currentDay}/${currentMonth}/${currentYear}`);

// Print the current window
function showCurrentPage() {
  window.print();
}

// Area of Triangle with three sides
let a = 5;
let b = 6;
let c = 7;
let s = (a + b + c) / 2;
let area = Math.ceil(Math.sqrt(s * ((s - a) * (s - b) * (s - c))));
console.log(`The area of triangle is ${area}`);

//Rotating string
let word = "w3resource";

//LeapYear
const determineYear = 2022;
function showLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
if (showLeapYear(determineYear)) {
  console.log(`${determineYear} is a leap year`);
} else {
  console.log(`${determineYear} is not a leap year`);
}

//1st Sunday
for (let i = 2014; i <= 2050; i++) {
  let showDate = new Date(i, 0, 1);
  if (showDate.getDay() === 0) {
    console.log(`January 1st, ${i} is a Sunday.`);
  } else {
    console.log(`January 1st, ${i} is not a Sunday`);
  }
}

//GuessNumber
/*let num = Math.floor(Math.random() * 10) + 1;
let guessNum = prompt("Guess the number between 1 to 10 inclusive!");
guessNum = parseInt(guessNum);
if (num === guessNum) {
  console.log("Matched");
} else {
  console.log("Not Matched");
}*/

// Days before Christmas
function daysLeft() {
  const showDate = new Date();
  const showYear = showDate.getFullYear();
  const xmasDate = new Date(showYear, 11, 25);
  const timeInterval = xmasDate - showDate;
  const timeLeft = Math.ceil(timeInterval / (1000 * 60 * 60 * 24));
  return timeLeft;
}
const timeLeft = daysLeft();
if (timeLeft === 0) {
  console.log("Merry Christmas!!!");
} else if (timeLeft === 1) {
  console.log("It's 1 day left utill Christmas.");
} else {
  console.log(`It is ${timeLeft} days left until Christmas.`);
}

// Arithmetic Operation
function multiplyNumber() {
  number_1 = document.getElementById("firstNumber").value;
  number_2 = document.getElementById("secondNumber").value;
  document.getElementById("result").innerHTML = number_1 * number_2;
}

function divideNumber() {
  number_1 = document.getElementById("firstNumber").value;
  number_2 = document.getElementById("secondNumber").value;
  document.getElementById("result").innerHTML = number_1 / number_2;
}

//converting Temperature
function displayCelsius(celsius) {
  let showCelsius = celsius;
  let celsiusToFahrenheit = (showCelsius * 9) / 5 + 32;
  console.log(`${showCelsius}\xB0C is ${celsiusToFahrenheit}\xB0F`);
}

function displayFahrenheit(fahrenheit) {
  let showFahrenheit = fahrenheit;
  let fahrenheitToCelsius = Math.round(((showFahrenheit - 32) * 5) / 9);
  console.log(`${showFahrenheit}\xB0F is ${fahrenheitToCelsius}\xB0C`);
}
displayCelsius(35);
displayFahrenheit(100);

//Creating variable
const myName = "Shakirat";
console.log(`My name is ${myName}`);

// Getting filename extension.
const myFileName = "portfolio.js";
const myNewFileName = myFileName.split(".").pop();
console.log(myNewFileName);

//Difference
function calculateDifference(h) {
  if (h <= 13) {
    return 13 - h;
  } else {
    return (13 - h) * 2;
  }
}
console.log(calculateDifference(13));
console.log(calculateDifference(70));

//Program to get the sum of two integers.
let num1;
let num2;
let addNumbers = num1 + num2;
function showResult(num1, num2) {
  let addNumbers = num1 + num2;
  if (num1 == num2) {
    return addNumbers * 3;
  } else {
    return addNumbers;
  }
}
num1 = 10;
num2 = 20;
console.log(showResult(num1, num2));

//Computing difference
function tripleNumber(i) {
  if (i > 19) {
    return (i - 19) * 3;
  } else {
    8;

    return 19 - i;
  }
}
console.log(tripleNumber(100));
console.log(tripleNumber(15));

//Checking 50
function check50(a, b) {
  if (a == 50 || b == 50 || a + b == 50) {
    return true;
  } else {
    return false;
  }
}
check50(50, 70);
check50(30, 100);
check50(10, 40);

//Checking 20 of 100 or 400.
function checkTwenty(f) {
  if (Math.abs(100 - f <= 20) || Math.abs(400 - f <= 20)) {
    return true;
  } else {
    return false;
  }
}
console.log(checkTwenty(20));
console.log(checkTwenty(179));
console.log(checkTwenty(200));
console.log(checkTwenty(400));

// Check Integer Sign
function checkSign(d, e) {
  if ((d > 0 && e < 0) || (d < 0 && e > 0)) {
    return true;
  } else {
    return false;
  }
}
console.log(checkSign(-5, -4));
console.log(checkSign(5, -4));
console.log(checkSign(5, 4));

//Checking prefix
let word1 = "ogenic";
let output1 = addPrefix(word1);
let word2 = "Pyogenic";
let output2 = addPrefix(word2);

function addPrefix(addWord) {
  if (addWord.startsWith("Py")) {
    return addWord;
  } else {
    return "Py" + addWord;
  }
}
console.log(output1);
console.log(output2);

// Removing Character
function removeCharacter() {
  let name = "Shakirat Adeyemi";
  let removedCharacter = name.charAt(2);
  let newName = name.replace(removedCharacter, "");
  return newName;
}
console.log(removeCharacter());

//Changing position
function changePosition() {
  let school = "Crescent";
  let changedPosition1 = school.charAt(0);
  let changedPosition2 = school.charAt(school.length - 1);
  let newSchool = changedPosition2 + school.slice(1, -1) + changedPosition1;
  return newSchool;
}
console.log(changePosition());

//Adding Character
function addCharacter() {
  let address = "Lawanson";
  let character = address.charAt(0);
  let addedCharacter1 = character + address + character;
  return addedCharacter1;
}
console.log(addCharacter());

// Checking multiple of 3 and 7
function checkMultiple(z) {
  if (z % 3 == 0 || z % 7 == 0) {
    return true;
  } else {
    return false;
  }
}
console.log(checkMultiple(49));

//Creating new String
function newCharacter(addString) {
  if (addString.length >= 3) {
    const lastString = addString.slice(-3);
    const newString = lastString + addString + lastString;
    return newString;
  } else {
    return "String length must be three or more.";
  }
}

//Check Java
function question27(word) {
  if (word.startsWith("Java")) {
    console.log("It starts with 'Java'");
  } else {
    console.log("it does not start with 'Java'");
  }
}
question27("JavaScript");

// Integer Range
function question28(value1, value2) {
  if ((value1 >= 50 && value1 <= 99) || (value2 >= 50 && value1 <= 99)) {
    return true;
  } else {
    return false;
  }
  console.log(question28(50, 150));
  console.log(question28(50, 80));
}

// 29. Double Integer Range
function question29(fig1, fig2, fig3) {
  if (
    (fig1 >= 50 && fig1 <= 99) ||
    (fig2 >= 50 && fig2 <= 99) ||
    (fig3 >= 50 && fig3 <= 99)
  ) {
    return true;
  } else {
    return false;
  }
  console.log(question29(30, 75, 100));
  console.log(question29(30, 40, 60));
  console.log(question29(60, 110, 80));
}

// 1. Current Date and Time.
function question1() {
  const currentDate = new Date();
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const dayOfWeek = daysOfWeek[currentDate.getDay()];
  return `Today is ${dayOfWeek}.`;
}
console.log(question1());

// 2. Print the current window
function question2() {
  window.print();
}

// 3.
function question3() {
  const currentDate = new Date();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();
  const seconds = currentDate.getSeconds();
  const getTimeHours = function (hours) {
    return hours >= 12 ? "PM" : "AM";
  };
  const showHours = hours % 12 || 12;
  const ampm = getTimeHours(hours);
  console.log(`Current time is ${showHours} ${ampm} : ${minutes} : ${seconds}`);
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  console.log(`${currentDay}/${currentMonth}/${currentYear}`);
}
question3();

// 4. Area of Triangle with three sides
function question4(a, b, c) {
  let s = (a + b + c) / 2;
  const area = Math.sqrt(s * ((s - a) * (s - b) * (s - c)));
  console.log(`The area of triangle is ${area}`);
}
question4(5, 6, 7);

// 5. Rotating string
function question5(word) {
  let rotateString = word;
  for (let i = 0; i < word.length; i++) {
    rotateString =
      rotateString.charAt(rotateString.length - 1) + rotateString.slice(0, -1);
    return rotateString;
  }
}
console.log(question5("w3resources"));

// 6. LeapYear
function question6(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
function determineLeapYear(year) {
  if (question6(year)) {
    return `${year} is a leap year`;
  } else {
    return `${year} is not a leap year`;
  }
}
console.log(determineLeapYear(2024));

//7. 1st Sunday
function question7(year) {
  for (let i = 2014; i <= 2050; i++) {
    let showDate = new Date(i, 0, 1);
    if (showDate.getDay() === 0) {
      return `January 1st, ${i} is a Sunday.`;
    }
  }
  return `January 1st, ${year} is not a Sunday.`;
}
console.log(question7(2027));

// 8. GuessNumber
function question8(guessNum) {
  let num = Math.floor(Math.random() * 10) + 1;
  guessNum = parseInt(guessNum);
  if (num === guessNum) {
    return "Matched";
  } else {
    return "Not Matched";
  }
}
console.log(question8());

// 9. Days before Christmas
function question9() {
  const showDate = new Date();
  const showYear = showDate.getFullYear();
  const xmasDate = new Date(showYear, 11, 25);
  const timeInterval = xmasDate - showDate;
  const timeLeft = Math.ceil(timeInterval / (1000 * 60 * 60 * 24));
  if (timeLeft === 0) {
    return "Merry Christmas!!!";
  } else if (timeLeft === 1) {
    return "It's 1 day left utill Christmas.";
  } else {
    return `It is ${timeLeft} days left until Christmas.`;
  }
}
console.log(question9());

// 10. Arithmetic Operation
function question10Multiply() {
  number_1 = document.getElementById("firstNumber").value;
  number_2 = document.getElementById("secondNumber").value;
  document.getElementById("result").innerHTML = number_1 * number_2;
}

function question10Divide() {
  number_1 = document.getElementById("firstNumber").value;
  number_2 = document.getElementById("secondNumber").value;
  document.getElementById("result").innerHTML = Math.ceil(number_1 / number_2);
}

// 11.converting Temperature
function question11Celsius(celsius) {
  let showCelsius = celsius;
  let celsiusToFahrenheit = (showCelsius * 9) / 5 + 32;
  return `${showCelsius}\xB0C is ${celsiusToFahrenheit}\xB0F`;
}

function question11Fahrenheit(fahrenheit) {
  let showFahrenheit = fahrenheit;
  let fahrenheitToCelsius = Math.round(((showFahrenheit - 32) * 5) / 9);
  return `${showFahrenheit}\xB0F is ${fahrenheitToCelsius}\xB0C`;
}
console.log(question11Celsius(35));
console.log(question11Fahrenheit(100));

// 12.
function question12() {
  return (showUrl = window.location.href);
}
console.log(question12);

// 13. Creating variable
function question13() {
  const myName = "Shakirat";
  return `My name is ${myName}`;
}
console.log(question13());

// 14. Getting filename extension
function question14() {
  const myFileName = "portfolio.js";
  const myNewFileName = myFileName.split(".").pop();
  return myNewFileName;
}
console.log(question14());

// 15. Difference
function question15(h) {
  if (h <= 13) {
    return 13 - h;
  } else {
    return (13 - h) * 2;
  }
}
console.log(question15(10));
console.log(question15(70));

// 16. Program to get the sum of two integers.
function question16(num1, num2) {
  let addNumbers = num1 + num2;
  if (num1 == num2) {
    return addNumbers * 3;
  } else {
    return addNumbers;
  }
}
num1 = 50;
num2 = 50;
console.log(question16(num1, num2));

// 17. Computing difference
function question17(i) {
  if (i > 19) {
    return (i - 19) * 3;
  } else {
    return 19 - i;
  }
}
console.log(question17(100));
console.log(question17(15));

// 18. Checking 50
function question18(a, b) {
  if (a == 50 || b == 50 || a + b == 50) {
    return true;
  } else {
    return false;
  }
}
console.log(question18(50, 70));
console.log(question18(30, 100));
console.log(question18(10, 40));

// 19. Checking 20 of 100 or 400.
function question19(f) {
  if (Math.abs(100 - f <= 20) || Math.abs(400 - f <= 20)) {
    return true;
  } else {
    return false;
  }
}
console.log(question19(20));
console.log(question19(179));
console.log(question19(200));
console.log(question19(400));

// 20. Check Integer Sign
function question20(d, e) {
  if ((d > 0 && e < 0) || (d < 0 && e > 0)) {
    return true;
  } else {
    return false;
  }
}
console.log(question20(-5, -4));
console.log(question20(5, -4));
console.log(question20(5, 4));

// 21. Checking prefix

function question21(addWord) {
  if (addWord.startsWith("Py")) {
    return addWord;
  } else {
    return "Py" + addWord;
  }
}
let word1 = "ogenic";
let output1 = question21(word1);
let word2 = "Pyogenic";
let output2 = question21(word2);

console.log(output1);
console.log(output2);

// 22. Removing Character
function question22() {
  let name = "Shakirat Adeyemi";
  let removedCharacter = name.charAt(2);
  let newName = name.replace(removedCharacter, "");
  return newName;
  console.log(question22());
}

// 23. Changing position
function question23() {
  let school = "Crescent";
  let changedPosition1 = school.charAt(0);
  let changedPosition2 = school.charAt(school.length - 1);
  let newSchool = changedPosition2 + school.slice(1, -1) + changedPosition1;
  return newSchool;
  console.log(question23());
}

// 24. Adding Character
function question24() {
  let address = "Lawanson";
  let character = address.charAt(0);
  let addedCharacter1 = character + address + character;
  return addedCharacter1;
}
console.log(question24());

// 25. Checking multiple of 3 and 7
function question25(z) {
  if (z % 3 == 0 || z % 7 == 0) {
    return true;
  } else {
    return false;
  }
}
console.log(question25(49));

// 26. Creating new String
function question26(addString) {
  if (addString.length >= 3) {
    const lastString = addString.slice(-3);
    const newString = lastString + addString + lastString;
    return newString;
  } else {
    return "String length must be three or more.";
  }
}
console.log(question26("hello"));

// 27. Check Java
function question27(word) {
  if (word.startsWith("Java")) {
    console.log("It starts with 'Java'");
  } else {
    console.log("it does not start with 'Java'");
  }
}
question27("JavaScript");

// 28. Integer Range
function question28(value1, value2) {
  if ((value1 >= 50 && value1 <= 99) || (value2 >= 50 && value1 <= 99)) {
    return true;
  } else {
    return false;
  }
}
console.log(question28(50, 150));
console.log(question28(50, 80));

// 29. Double Integer Range
function question29(fig1, fig2, fig3) {
  if (
    (fig1 >= 50 && fig1 <= 99) ||
    (fig2 >= 50 && fig2 <= 99) ||
    (fig3 >= 50 && fig3 <= 99)
  ) {
    return true;
  } else {
    return false;
  }
}
console.log(question29(30, 75, 100));
console.log(question29(30, 40, 40));
console.log(question29(60, 110, 80));

// 30.
function question30(word) {
  if (word.length >= 5 && word.substring(4, 10) === "Script") {
    return word.substring(0, 4) + word.substring(10);
  } else {
    return word;
  }
}
console.log(question30("HelloScriptWorld"));
console.log(question30("JavaScript"));

// 31.
function question31(x, y, z) {
  if (x > y && x > z) {
    return x;
  } else if (y > x && y > z) {
    return y;
  } else {
    return z;
  }
}
console.log(question31(100, 150, 1000));

// 32. Closest value to 100
function question32(c, d) {
  const number = 100;
  const value1 = Math.abs(c - number);
  const value2 = Math.abs(d - number);
  if (value1 < value2) {
    return value1;
  } else {
    return value2;
  }
}
console.log(question32(20, 30));

// 33. Checking ranges of two intergers
function question33(x, y) {
  if (
    (x >= 40 && x <= 60 && y >= 40 && y <= 60) ||
    (x >= 70 && x <= 100 && y >= 70 && y <= 100)
  ) {
    return true;
  } else {
    return false;
  }
}
console.log(question33(44, 56));

// 34.
function question34(d, e) {
  if (d >= 40 && d <= 60 && e >= 40 && e <= 60) {
    return true;
  } else {
    return false;
  }
}
console.log(question34(30, 40));

// 35.
function question35(word) {
  if (word.includes(word.charAt(1)) && word.includes(word.charAt(3))) {
    return true;
  } else {
    return false;
  }
}
console.log(question35("Shakirat"));

// 36.
function question36(d, e, f) {
  if (d > 0 && e > 0 && f > 0) {
    return d % 10 == e % 10 && e % 10 == f % 10 && d % 10 == f % 10;
  } else {
    return false;
  }
}
console.log(question36(42, 52, 102));
console.log(question36(42, -52, 102));

// 37.
function question37(word) {
  if (word.length <= 3) {
    return word.toUpperCase();
  } else {
    const newWord = word.substring(0, 3);
    const remainingWord = word.substring(3);
    return newWord + remainingWord;
  }
}
console.log(question37("Fas"));

// 38.
function question38(exam, marks) {
  if (exam === "Final-exam" && marks >= 90) {
    return true;
  } else if (exam === "Final-exam" && marks >= 89 && marks <= 100) {
    return true;
  } else {
    return false;
  }
}

console.log(question38("Final-exam", 95));
console.log(question38("Mid-term", 95));

// 39.
function question39(h, i) {
  const j = h + i;
  if (j >= 50 && j <= 80) {
    return 65;
  } else {
    return 80;
  }
}
console.log(question39(30, 20));
console.log(question39(100, 80));

// 40.
function question40(a, b) {
  if (a == 8 || b == 8 || a + b == 8 || a - b == 8) {
    return true;
  } else {
    return false;
  }
}
console.log(question40(7, 18));
console.log(question40(8, 12));

// 41.
function question41(h, i, j) {
  if (h == i && i == j) {
    return 30;
  } else if (h == i || i == j || j == h) {
    return 40;
  } else {
    return 20;
  }
}
console.log(question41(5, 5, 5));
console.log(question41(5, 5, 20));
console.log(question41(45, 25, 15));

// 42.
function question42(m, n, o) {
  if (m < n && n < o) {
    return "Strict Mode";
  } else if (m <= n && n <= o) {
    return "Soft Mode";
  } else {
    return "Not increasing";
  }
}
console.log(question42(10, 15, 31));
console.log(question42(15, 10, 31));
console.log(question42(10, 10, 31));

// 43.
function question43(x, y, z) {
  if (x % 10 === y % 10 || y % 10 === z % 10 || z % 10 === x % 10) {
    return true;
  } else {
    return false;
  }
}
console.log(question43(22, 12, 52));
console.log(question43(22, 10, 52));
console.log(question43(25, 12, 57));

// 44.
function question44(x, y, z) {
  if (x >= 20 && (x < y || x < z)) {
    return true;
  } else if (y >= 20 && (y < x || y < z)) {
    return true;
  } else if (z >= 20 && (z < x || z < y)) {
    return true;
  } else {
    return false;
  }
}
console.log(question44(15, 25, 30));

// 45.
function question45(a, b) {
  if (a == 15 || b == 15 || a + b == 15 || a - b == 15) {
    return true;
  } else {
    return false;
  }
}
console.log(question45(7, 15));
console.log(question45(25, 10));

// 46.
function question46(y, z) {
  if (y % 7 == 0 || z % 7 == 0 || y % 11 == 0 || z % 11 == 0) {
    return true;
  } else {
    return false;
  }
}
console.log(question46(49, 12));

//47.
function question47(number) {
  return number >= 40 && number <= 10000;
}
console.log(question47(5000));

// 48.
function question48() {
  const inputWord = "Remit";
  const newInputWord = inputWord.split("").reverse().join("");
  return newInputWord;
}
console.log(question48());

// 49.
function function49(str) {
  let newWord = "";
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char >= "A" && char <= "Z") {
      newWord += String.fromCharCode(char.charCodeAt(0) + 1);
    } else if (char >= "a" && char <= "z") {
      newWord += String.fromCharCode(char.charCodeAt(0) + 1);
    } else {
      newWord += char;
    }
  }
  return newWord;
}
console.log(function49("school"));

// 50.
function question50(word) {
  let words = word.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  let upperWord = words.join(" ");
  return upperWord;
}
console.log(question50("how are you"));

// 51.
function question51(number) {
  const currentHours = Math.floor(number / 60);
  const currentMinutes = number % 60;
  return `${currentHours}:${currentMinutes}`;
}
console.log(question51(150));

//52.
function question52(word) {
  return word.split("").sort().join("");
}
console.log(question52("Shakirat"));

//53.
function question53(addString) {
  for (let i = 0; i < addString.length - 3; i++) {
    if (
      (addString[i] === "a" && addString[i + 3 === "b"]) ||
      (addString[i] === "b" && addString[i + 3] === "a")
    ) {
      return true;
    }
  }
  return false;
}
console.log(question53("ability"));
console.log(question53("break"));

// 54.
function question54(vowel) {
  return vowel.replace(/[^aeiou]/g, "").length;
}
console.log(question54("Fashion"));

// 55.
function question55(character) {
  let smallLetter = character.toLowerCase();
  let letterP = 0;
  let letterT = 0;
  for (let i = 0; i < smallLetter.length; i++) {
    let newLetter = smallLetter.charAt(i);
    if (newLetter === "p") {
      letterP++;
    } else if (newLetter === "t") {
      letterT++;
    }
  }
  return letterP === letterT;
}
console.log(question55("peppermint"));
console.log(question55("partner"));

// 56.
function question56(x, y) {
  let z = (x + y) / 2;
  let number = z.toString();
  let newWord = number.split(",");
  return newWord;
}
console.log(question56(20, 10));

// 57.
function question57(letter, copy) {
  if (letter < 0) return false;
  else return letter.repeat(copy);
}
console.log(question57("Hello", 50));

// 58.
function question58(word) {
  if (word.length >= 3) {
    newWord = word.substring(word.length - 3);
    return newWord.repeat(4);
  } else return false;
}
console.log(question58("python"));

// 59.
function question59(strCharacter) {
  if (strCharacter.length % 2 === 0) {
    return strCharacter.slice(0, strCharacter.length / 2);
  }
  return strCharacter;
}
console.log(question59("Four"));

//60.
function question60(info) {
  return info.substring(1, info.length - 1);
}
console.log(question60("happy"));

// 61.
function question61(word1, word2) {
  let newWord1 = word1.slice(1);
  let newWord2 = word2.slice(1);
  return newWord1 + newWord2;
}
console.log(question61("cat", "dog"));

//62.
function question62(str) {
  if (str.length >= 3) {
    return str.slice(-3) + str.slice(0, -3);
  }
  return str;
}
console.log(question62("hi"));
console.log(question62("happy"));

// 63.
function question63(text) {
  if (text.length % 2 != 0) {
    newText = (text.length + 1) / 2;
    return text.slice(newText - 2, text + 1);
  }
  return text;
}
console.log(question63("Courters"));

// 64.
function question64(oneWord, twoWord) {
  if (oneWord.length === twoWord.lengh) {
    return oneWord + twoWord;
  } else {
    let average = Math.min(oneWord.length, twoWord.length);
    let average1 = oneWord.slice(0, average);
    let average2 = twoWord.slice(0, average);
    return average1 + average2;
  }
}
console.log(question64("Hello", "you"));

// 65.
function question65(word) {
  if (word.length >= 6) {
    return word.endsWith("Script");
  } else {
    return null;
  }
}
console.log(question65("javaScript"));
console.log(question65("hello"));

// 66.
function question66(city) {
  if (city.startsWith("Los") || city.startsWith("New")) {
    return city;
  }
  return null;
}
console.log(question66("New york"));
console.log(question66("Los Angeles"));
console.log(question66("Angeles"));

// 67.
function question67(text) {
  if (
    text.length > 0 &&
    (text.charAt(0) === "P" || text.charAt(text.length - 1) === "P")
  ) {
    return text.slice(1, -1);
  } else {
    return text;
  }
}
console.log(question67("Parallel"));
console.log(question67("Light"));

// 68.
function question68(word, n) {
  if (word.length >= n) {
    let word1 = word.slice(0, n);
    let word2 = word.slice(-n);
    return word1 + word2;
  } else {
    return null;
  }
}
console.log(question68("example", 2));
console.log(question68("school", 2));

// 69.
function question69(number) {
  return number[0] + number[1] + number[2];
}
console.log(question69([50, 70, 30]));

// 70.
function question70(e) {
  return [e[2], e[1], e[0]];
}
console.log(question70([10, 7, 15]));

// 71.
function question71(number) {
  if (number.length >= 1) {
    let lastNumber = number.length - 1;
    return number[0] == 1 || number[lastNumber] == 1;
  }
}
console.log(question71([15, 25, 7, 6, 1]));

// 72.
function question72(f) {
  if ((f.length = 3)) {
    let lastF = f.length - 1;
    return f[0] == f[lastF];
  } else {
    return false;
  }
}
console.log(question72([2, 4, 2]));

//73.
function question73(fig) {
  if ((fig.length = 3)) {
    return [fig[2], fig[1], fig[0]];
  }
}
console.log(question73([14, 19, 79]));

// 74.
function question74(fig) {
  let largestFig = Math.max(fig[0], fig[fig.length - 1]);
  for (let i = 1; i < fig.length - 1; i++) {
    fig[i] = largestFig;
  }
  return fig;
}
console.log(question74([9, 5, 30, 10, 17]));

// 75.
function question75(arr1, arr2) {
  let newArray = [];
  newArray.push(arr1[1], arr2[1]);
  return newArray;
}
console.log(question75([5, 10, 52], [12, 9, 7]));

// 76.
function question76(num) {
  let newNum = [];
  newNum.push(num[0], num[num.length - 1]);
  return newNum;
}
console.log(question76([2, 3, 5, 10]));

// 77.
function question77(arr) {
  if ((arr.length = 2)) {
    let newArr = arr.includes(1) || arr.includes(3);
    return newArr;
  }
}
console.log(question77([2, 5]));
console.log(question77([1, 3]));

// 78.
function question78(arr) {
  if (arr.length === 2) {
    if (!arr.includes(1) || !arr.includes(3)) {
      return arr;
    } else {
      return false;
    }
  }
}
console.log(question78([16, 19]));
console.log(question78([1, 3]));

// 79.
function question79(num) {
  if (num.length <= 2) {
    let x = num[0];
    let y = num[1];
    if ((x === 30 && y === 30) || (x === 40 && y === 40)) {
      return true;
    }
  }
  return false;
}
console.log(question79([20, 30]));
console.log(question79([30, 30]));

// 80.
function question80(arr) {
  if (arr.length >= 1) {
    let first = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = first;
  }
  return arr;
}
console.log(question80([5, 6, 7, 8, 9, 10]));

// 81.
function question81(number) {
  if ((number.length = 2)) {
    return (number % 10) + Math.floor(number / 10);
  }
}
console.log(question81(77));

// 82.
function question82(i, j) {
  let sum = i ^ j;
  return sum;
}
console.log(question82(122, 139));

// 83.
function question83(str) {
  if (str.length === 0) {
    return null;
  }
  let longestStr = str[0];
  for (let i = 1; i < str.length; i++) {
    if (str[i].length > longestStr.length) {
      longestStr = str[i];
    }
  }
  return longestStr;
}
console.log(question83(["banana", "cat", "five"]));

// 84.
function question84(replaceCharacter) {
  let answer = "";

  for (let i = 0; i < replaceCharacter.length; i++) {
    let char = replaceCharacter[i];
    if (/[a-z]/.test(char.toLowerCase())) {
      if (char === "z") {
        answer += "a";
      } else {
        answer += String.fromCharCode(char.toLowerCase().charCodeAt(0) + 1);
      }
    } else if (/[A-Z]/.test(char.toUpperCase())) {
      if (char === "Z") {
        result += "A";
      } else {
        answer += String.fromCharCode(char.toUpperCase().charCodeAt(0) + 1);
      }
    }
  }
  return answer;
}
console.log(question84("Matter"));

// 85.
function question85(arrNum) {
  if (arrNum.length === 0) {
    return "Empty";
  }
  let part1 = 0;
  let part2 = 0;
  for (let i = 0; i < arrNum.length; i++) {
    if (i % 2 === 0) {
      part1 += arrNum[i];
    } else {
      part2 += arrNum[i];
    }
  }
  return [part1, part2];
}
console.log(question85([5, 6, 7, 8, 9.1]));

// 86.
function question86(angle) {
  if (angle < 90) {
    return "Acute angle";
  } else if (angle === 90) {
    return "Right angle";
  } else if (angle < 180) {
    return "Obtuse angle";
  } else {
    return "Straight angle";
  }
}
console.log(question86(45));
console.log(question86(90));
console.log(question86(145));
console.log(question86(180));

// 87.
function question87(arr1, arr2) {
  if (arr1.length === arr2.length) {
  }
}

// 88.
function question88(num1, num2, n) {
  if (
    (num1 % n === 0 && num2 % n === 0) ||
    (num1 % n !== 0 && num2 % n !== 0)
  ) {
    return true;
  }
  return false;
}
console.log(question88(10, 15, 5));
console.log(question88(11, 15, 5));

// 89.
function question89(a, b, c) {
  return a + b == c || a - b == c || a * b == c || a / b == c;
}
console.log(question89(3, 2, 5));
console.log(question89(15, 10, 5));
console.log(question89(3, 2, 6));
console.log(question89(30, 2, 15));

// 90.
function question90(arr) {}

// 91.
function question91() {}

// 92.
function question92(arr) {
  if (arr.length < 2) {
    return "It must be at least 2";
  }
  let highest = 0;
}

// 93.
function question93() {}

// 99.
function question99(str1, str2) {}

//100.
function question100(arr1, arr2) {
  for (let i = 0; i < arr1.length; i++) {
    if (arr2.indexOf(arr1[i]) != -1) {
      return true;
    }
  }
  return false;
}
console.log(question100([1, 2, 3], [4, 5, 3]));
