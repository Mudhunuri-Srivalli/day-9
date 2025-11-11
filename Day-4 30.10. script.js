// Part 1: let, var, const & Scope
// 1
var a = 10;
let b = 20;
const c = 30;
console.log(a, b, c);


//  Output: 10 20 30


// 2️
// var x = 5;
// var x = 10;
// console.log(x);


//  Output: 10

// 3️
// let y = 5;
// y = 10;
// console.log(y);


//  Output: 10


// 4️
// const z = 5;
// z = 10;
// console.log(z);


//  Error: TypeError: Assignment to constant variable.


// 5️
// {
//   var a = 1;
//   let b = 2;
//   const c = 3;
// }
// console.log(a);
// console.log(b);


//  Output:

// 1
// ReferenceError: b is not defined



// 6️
// for (var i = 0; i < 3; i++) {}
// console.log(i);


//  Output: 3


// 7️
// for (let j = 0; j < 3; j++) {}
// console.log(j);


// Error: ReferenceError: j is not defined


// 8️
// console.log(a);
// var a = 10;


//  Output: undefined


// 9️
// console.log(b);
// let b = 10;


//  Error: ReferenceError: Cannot access 'b' before initialization

// 10
// const person = { name: "Noor" };
// person.name = "Jahan";
// console.log(person.name);


//  Output: Jahan


//  Part 2: Operators
// 1️
// console.log(5 + "5");


//  Output: "55"


// 2️
// console.log("5" - 2);


//  Output: 3


// 3️
// console.log(5 == "5");
// console.log(5 === "5");


//  Output:

// true
// false




// 4️
// console.log(null == undefined);
// console.log(null === undefined);


//  Output:

// true
// false




// 5️
// console.log(true && false);
// console.log(true || false);


//  Output:

// false
// true

// 6️
// console.log(5 > 3 ? "Yes" : "No");


//  Output: "Yes"


// 7️
// let a = null ?? "Default";
// console.log(a);


//  Output: "Default"


// 8️
// let a = 0 ?? 5;
// console.log(a);


//  Output: 0


// 9️
// console.log(5 & 3);
// console.log(5 | 3);


//  Output:

// 1
// 7



// 10
// let x = 5;
// x += 3;
// console.log(x);


//  Output: 8
