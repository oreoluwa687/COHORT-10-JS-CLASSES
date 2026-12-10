//higher order array methods
// foreach
let fruits = ['Mango', "Orange", "Banana","Pawpaw"]

// Print each friut
fruits.forEach(function (friut) {
    console.log("I love " + friut);
})

fruits.forEach((friut) => {
    console.log("I love " + friut);
})

let arrOfNums = [1, 2, 3, 4, 5, 6]
arrOfNums.forEach((num) => {
    console.log(num * 2);
})

// MAP
let doubledNums = arrOfNums.map((num) => {
    return num * 2
})
console.log(doubledNums);

let prices = [500, 1200, 800, 3000]
// Add 10% VAT to every price
let pricesWithVAT = prices.map(function(price) {
    return price * 1.1
})
console.log(prices);
console.log(pricesWithVAT);

// FILTER
const studentScore = [22, 45, 78, 90, 34,67, 88, 92, 35, 70]
// Filter out scores greater than or equal to 70
const passingScore = studentScore.filter(function(score) {
    return score >= 70
})
console.log(passingScore);

const failingScores = studentScore.filter((score) => score < 70)
console.log(failingScores);

// FIND
// Find first student who scored above 70
let topStudent = studentScore.find ((s) => s > 70)
console.log(topStudent);

//Findindex
let topStudentIndex = studentScore.findIndex((s) => s > 70)
console.log(topStudentIndex);


let myNumbers = [10, 15, 20,25,30,35,40,45,50]
console.log(myNumbers[0]);
console.log(myNumbers.length - 1);

myNumbers.push(20)

myNumbers.shift()

myNumbers.unshift(10)

myNumbers.forEach(function(number) {
    console.log(number * 3)
})

let numberMultiply = myNumbers.map(function(num) {
    return num * 2
})
console.log(numberMultiply);

let numberGreater = myNumbers.filter(function(num) {
    return num > 25 
})
console.log(numberGreater);

let numberGreaters = myNumbers.find(function(num) {
    return num > 30 
})
console.log(numberGreaters);

let numberGreaterIndex = myNumbers.findIndex(function(num) {
    return num > 30
})
console.log(numberGreaterIndex);

console.log(myNumbers);
console.log(myNumbers.length);