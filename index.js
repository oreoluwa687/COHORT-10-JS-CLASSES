/*
console.log('HELLO WORLD');
var me = 'friday'
console.log(me);
var me = 'Esther'
me = 'Vine'
let myName = 'Esther'
var container = 'esther'
container = 'friday'
myName = 'ibrahim'
const age = 25
console.log(container,myName);

let testStr = "Hello class"
let testNum = 5;
let testBool = true;
let testNull = null;
let testUndefined;
console.log(testStr)
console.log(testNum)
console.log(testBool)
console.log(testNull)
console.log(testUndefined)

let login = "Esther , esther@test.com"
login = null

let exam
exam = 60
console.log(exam)

let x = 25
let y = 4
// Arithmetic Operators
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

// Comparison operators
/*
== : equality operator
=== : strictly equality operator
!= :not equality operator 
!=== : not strictly equality operator
> : greater than operator
< : less than operator
>= : greater than or equal operator
<= : less than or equal operator

console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x !== y);
console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);

//logical operators

let hasId = true
let userAge = 18

console.log(hasId && userAge >= 18); // true && true = true
console.log(hasId || userAge >= 18); // true || true = true
console.log(!hasId); // false

let votersCard = true
let citizen = false
console.log(votersCard && citizen); // true && false = false
console.log(votersCard || citizen); // true || false = true
console.log(!votersCard); // false
console.log(!citizen); // true

// assignment operators
/*
= : assignment 
+=: addition assignment operator
-= : subtraction assignment operator
<= :

let a = 10
let b = 5
a += b // a = a + b
console.log(a)
a -= b // a = a - b
console.log(a)
a *= b // a = a * b
console.log(a)
a /= b // a = a / b
console.log(a)
a %= b // a = a % b
console.log(a)
a ++  // a = a + 1
console.log(a)
a --  // a = a - 1
console.log(a)

// create 5 variable and assign them values of different data types. Then use console.log() to print the values of these varables to the console.
// perform the following assignment operation on the two numbers and print the results to the console: addition, subtraction, multiplication, divison,increacment,decrement and modolus
/*
let name = 'ibrahim'
let myAge = 20
let isStudent = true
let value = null
let score;
console.log(name);
console.log(age);
console.log(isStudent);
console.log(value);
console.log(score);

let num1 = 10
let num2 = 3
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
num1++
console.log(num1);
num1--
console.log(num1);
console.log(num1 % num2);

console.log(num1 == num2);
console.log(num1 === num2);
console.log(num1 != num2);
console.log(num1 !== num2);
console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 >= num2);
console.log(num1 <= num2);
*/
// Question 1
// let age = 18
// if (age < 12) {
//     console.log('Your charge is Ν1000');
// } else if(age <= 17) {
//     console.log('Your charge is Ν1500');
// } else {
//     console.log('Your charge is Ν2500');
// }

// Question 2
// let temperature = 31
// if ( temperature < 20) {
//     console.log("it's cold.");
// } else if(temperature <= 30) {
//     console.log("The weather is warm.");
// } else {
//     console.log("it's hot");
// }

// Question 3
// let orderAmount = 60000;
// if (orderAmount >= 50000) {
//     console.log('Free delivery');
// } else if (orderAmount >= 20000 && orderAmount < 50000) {
//     console.log('Delivery fee: Ν1000');
// } else {
//     console.log('Delivery fee: Ν2000');
// }

// Question 4
// let salary = 100000
// let yearsOfService = 3
// if (yearsOfService >= 10) {
//     bonus = salary * 0.2
// } else if (yearsOfService >= 5) {
//     bonus = salary * 0.1
// }else {
//     bonus = 0
// };
// console.log(`Bonus: N${bonus}`);

// Question 5
let waterLevel = 100;
if(waterLevel <= 20) {
    console.log("Water level is low.");
}else if (waterLevel <= 70) {
    console.log("Water level is moderate.");
}else {
    console.log("Water tank is almost full.");
}

let gender = "Male"
if(gender === male) {
    console.log("you are a male");
} else if(gender === female) {
    console.log("you are a female");
} else {
    console.log("you are trans");
}