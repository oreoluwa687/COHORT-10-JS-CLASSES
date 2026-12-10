function add() {
    let a = 10
    let b = 20
    let c = a + b
    console.log(c);
}
add()

//function with params
function add2 (a, b) {
    let c = a + b
    console.log(c);
}
add2(8 , 4)
add2(7 , 3)

function displayName(name) {
     console.log(`Hello ${name}`);
}
displayName("Femi");
displayName('Ibrahim');
displayName("Ope");

function subs(a, b) {
    let c = a - b
    console.log(c);
}

function div(a, b) {
    let c = a / b
    console.log(c);
}

function multiplication(a, b) {
    let c = a * b
    console.log(c);
}

function modolus(a, b) {
    let c = a % b
    console.log(c);
}

const grader = (score) => {
    if(score >= 70) {
        return 'Grade A'
    }
}

function greet(name){
    return `WELCOME TO OUR SITE DEAR ${name}`
}

const greet = function(name) {
    return "Hi" + name
}

console.log(greet('Esther'))
console.log(greet('Uzoma'))
console.log(greet('Titi'))

function ageChecker(age) {
    if(age >= 18) {
        return 'You be Egbonnnn'
    }else {
        return `Small pikin`
    }
}

console.log(ageChecker(14));
console.log(ageChecker(16));
console.log(ageChecker(18));
console.log(ageChecker(24));

// ARROW FUNCTION
//REGULAR:
function mutiply(a,b) {return a * b}

//Expression:
const mutiply2 = function(a,b) {return a * b}

//Arrow:
const mutiply3 = (a,b) => {return a * b}


// Global scope
let schoolFees;
const payFees = () => {
    schoolFees = 5000
    return schoolFees
}

console.log(payFees());
console.log('this is school fess' + schoolFees);

// local scope
const payFees2 =() => {
    let schoolFees2 = 5000
    return schoolFees2
}
console.log(payFees2());