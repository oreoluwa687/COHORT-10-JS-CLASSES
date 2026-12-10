// for (let i = 1; i <= 5; i++) {
//     console.log("count:" + i);
// }

// for (let y =0; y<= 20; y++) {
//     console.log(`2 times ${y} = ${y * 2}`);
// }

let ArrayOfItems = ["Rice", 'Beans', 'Garri', 'Yam']


for(let items = 0; items < ArrayOfItems.length; items++) {
    console.log(`i need ${ArrayOfItems[items]}`);
}


// WHILE LOOPS
let attempts = 0
while(attempts < 3) {
    console.log("Attempt number: " + (attempts + 1));
    attempts++
}

let num = 1
while(num <= 5) {
    console.log(num);
    num++
}

let number = 10
while(number >= 0) {
    console.log(number);
    number--
}

let count = 1
while(count <= 12) {
    console.log(`5 * ${count} = ${5 * count}`);
    count++
}

let students = ['Esther',"Adebimpe", "josh", "titi", "Oreoluwa"]

let i = 0
while (i < students.length) {
    console.log(students[i]);
    i++
}