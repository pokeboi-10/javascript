// String datatype - a string is a sequence of characters that are anclosed inside of qoutes.

let name="Bev"
console.log("The name is:", name)

// Floating point - This is a number with a decimal
let quantity= 25.5
console.log("Quantity of milk is:", quantity)
console.log(typeof(quantity))

// Boolean - It returns true or false.
let isAdult = true
let isRegistered = false

console.log("Is James an adult?", isAdult)
console.log("Is he registered as a voter?", isRegistered)

// Undefined- This is a datatype that has been diclared but their is no value that has been assigned to it.
let county;
console.log("The county is:", county)

// null datatype - It is adatatype that conttains null values.
let username = null
console.log("What is the username?", username)

// Object datatype - It contains properties of a single entity,storage of data in key value pair.

// let student = {
    // name : "Miluo",
    // course : "Software Engineering",
    // age : 20,
// };

// console.log(student.name) // Miluo
// console.log(student["age"]) // 20

// Array datatype - It stores a list of items using indexes.

// let teachers = ["Benard","Kamotho","Dancun","Ombima"];

// console.log(teachers[1]) // Kamotho

// Objects inside an array.

// let students = [
    // {name:"Joshua",age:20},
    // {name:"Pokeboi",age:18},
    // {name:"Casanova",age:19}
// ];

// console.log(students[0].name)

let person = {
    name : "Miluo Joshua",
    age : 20,
    isRegistered : true,
};

console.log("The details of the person is:", person)

// Check the datatype
console.log(typeof(person))

// First method, square brackets notation.
console.log(person["age"])

// Second method.dot notation
console.log(person.name)

// Array datatype. This refers to a collection of items that are on indexes.

let fruits = ["mango","Banana","Orange","lemon","Grapes","Melon","Pineapples"]
fruits.unshift("pears")

console.log("The entire array of fruits is:" ,fruits)

// To access the items of an array we use the index.
console.log(fruits[3])

// U can slice items of an array.
console.log(fruits.slice[2, 5])

