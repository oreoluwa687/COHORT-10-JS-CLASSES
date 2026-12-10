let studentData = {
    name: 'Ada',
    age : 20,
    course : "Frontend development",
}
console.log(studentData);

// accessing object properties

let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true
};
console.log(student.name);
console.log(student.age);
console.log(student.department);
console.log(student.isEnrolled);
console.log(student);

//access with [""]
console.log(student["name"]);
console.log(student["age"]);
console.log(student["department"]);
console.log(student["isEnrolled"]);


// naming convention in js
//1. use carmelCase or snake_case for property name {variable names} and function names, For example: firstName, lastName, calculateTotal.
// 2. Use PascalCase for class names, For example: Person, Car, Student. 
// 3. Use UPPERCASE for constants. For example: MAX_VALUE, PI, API_KEY.
// 4. Avoid using special characters or spaces in names. Stick to letters, numbers, and underscores.
// 5. Be descriptive and meaningful wth your name to improve code readibilty 

let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000
};

// ADD a new property
phone.color = "Phantom Black";
console.log(phone.color);

// UPDATE an existing property
phone.price = 320000;
console.log(phone.price);

// DELETE a property
delete phone.model;
console.log(phone.model);

console.log(phone); 

// object destructuring
let employee = {
    name: "Tunde Balogun",
    role : "Frontend developer",
    salary : 450000,
    city: "Lagos"
}

// Without destructuring (long way)
let name1 = employee.name;
let role1 = employee.role;

// with destructuring (short and clean!)
const {name, role, salary, city} = employee
const {name : fullName, role : jobRole} = employee // renaming variables


console.log(fullName);
console.log(jobRole);
console.log(name);
console.log(role);
console.log(salary);
console.log(city);