// Part 1: Functional Scope vs Block Scope (let, var, const) — 10 Output Based Questions
// Concept focus: variable scope, shadowing, redeclaration, and hoisting
// Q1
function test() {
  var x = 10;
  if (true) {
    var x = 20;
    console.log(x);
  }
  console.log(x);
}
test();
output:20
20

Q2
function example() {
  let y = 5;
  if (true) {
    let y = 10;
    console.log(y);
  }
  console.log(y);
}
example();
output:10
5

Q3
function run() {
  if (true) {
    var a = 100;
    let b = 200;
    const c = 300;
  }
  console.log(a);
  console.log(typeof b);
}
run();
output:100
undefined

Q4
var x = 1;
function outer() {
  console.log(x);
  var x = 2;
}
outer();
output:undefined

Q5
let x = 10;
{
  let x = 20;
  {
    let x = 30;
    console.log(x);
  }
  console.log(x);
}
console.log(x);
output:30
20
10

Q6
{
  var a = 1;
  let b = 2;
  const c = 3;
}
console.log(a);
console.log(typeof b);
console.log(typeof c);
output:1
undefined
undefined

Q7
for (var i = 0; i < 3; i++) {}
console.log(i);

for (let j = 0; j < 3; j++) {}
console.log(typeof j);
output:3
undefined

Q8
function demo() {
  console.log(a);
  var a = 50;
  console.log(a);
}
demo();
output:undefined
50

Q9
function blockTest() {
  const value = 5;
  if (true) {
    const value = 10;
    console.log(value);
  }
  console.log(value);
}
blockTest();
output:10
5

Q10
function testScope() {
  if (true) {
    var x = "var inside";
    let y = "let inside";
  }
  console.log(x);
  console.log(typeof y);
}
testScope();
// output:var inside
undefined


// 🧩 Part 2: if, else if, and switch case — Practice Tasks
// Concept focus: decision making and control flow
// 🎯 Tasks
// Write a program that checks a student's marks and prints:


// "Grade A" if marks > 80


// "Grade B" if marks between 60–80


// "Grade C" if marks between 40–60


// "Fail" otherwise

let marks = 75;
if (marks > 80) console.log("Grade A");
else if (marks >= 60) console.log("Grade B");
else if (marks >= 40) console.log("Grade C");
else console.log("Fail");


// Use a switch case to print the day name when given a number (1–7).
let day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}


// Create a simple calculator using switch case (add, sub, mul, div).

let a = 10, b = 5, op = "mul";
switch (op) {
  case "add": console.log(a + b); break;
  case "sub": console.log(a - b); break;
  case "mul": console.log(a * b); break;
  case "div": console.log(a / b); break;
  default: console.log("Invalid operation");
}

// Using if...else if, check a person’s age group:


// below 13 → "Child"


// 13–19 → "Teen"


// 20–59 → "Adult"


// 60+ → "Senior"

let age = 22;
if (age < 13) console.log("Child");
else if (age <= 19) console.log("Teen");
else if (age <= 59) console.log("Adult");
else console.log("Senior");

// Use switch to print a message for traffic light colors (red → stop, yellow → wait, green → go).

let color = "yellow";
switch (color) {
  case "red": console.log("Stop"); break;
  case "yellow": console.log("Wait"); break;
  case "green": console.log("Go"); break;
  default: console.log("Invalid color");
}



// ⚡ Part 3: if...else if, switch case, falsy values & nullish coalescing — 10 Output Based Questions
// Concept focus: condition checking, falsy values (false, 0, "", null, undefined, NaN) and ?? operator
// Q1
// let a = 0;
// if (a) console.log("Truthy");
// else console.log("Falsy");
Output: Falsy
// Q2
// let value = null ?? "default";
// console.log(value);
Output: "default"
// Q3
// let x;
// let y = x ?? 10;
// console.log(y);
Output: 10
// Q4
// let name = "";
// console.log(name || "Guest");
// console.log(name ?? "Guest");
Output:

Guest
""
// Q5
// let n = NaN;
// if (n) console.log("True");
// else console.log("False");
Output: False
// Q6
// let choice = 2;
// switch (choice) {
//   case 1:
//     console.log("One");
//   case 2:
//     console.log("Two");
//   case 3:
//     console.log("Three");
//     break;
//   default:
//     console.log("Other");
// }
Output:

Two
Three
// Q7
// let userInput = undefined;
// let result = userInput ?? "No Value";
// console.log(result);
Output: "No Value"
// Q8
// let num = "5";
// if (num == 5) console.log("== works");
// if (num === 5) console.log("=== works");
Output: "== works"
// Q9
// let test = 0 || "fallback";
// let check = 0 ?? "fallback";
// console.log(test, check);
// Output:

// fallback 0
// Q10
// let score = null;
// if (score ?? 0 > 50) console.log("Passed");
// else console.log("Failed");

Output: "Failed"