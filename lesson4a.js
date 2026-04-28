// Functions with parameters.
// parameters are values that gets passed as arguments when we invoke a funcion.
// They help us to create functions that can be reusable throughout a program.

function greeting(name){
    console.log("Hello",name,"How have you been?")
}

greeting("Shillah Atieno")
greeting("Eunike Ochieng'")
greeting("Faith")

console.log("=========================")

// Below is a function with parameter to calculate the sum of two numbers.

function addition(number1, number2){
    sum = number1 + number2
    console.log("The sum of the numbers is:", sum)
}

addition(55, 50)

console.log("=========================")

// By use of functions with parameters Calculate the area of a tringle who's base is 20 cm and height is 12 cm.

function values(base, height){
    area = 1/2 *(base * height)
    console.log("The area is:", area)
}

values(20, 12)

console.log("============================")

// Find the simple interest given the principle as 50000, rate as 5% and time as 8years.

function simpleinterest(principle, rate, time){
    sinterest = principle*rate*time
    console.log("The simple interest is:", sinterest)
}

simpleinterest(50000, 5/100, 8)