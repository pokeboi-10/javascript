// Arrow functions.
// This is a  function that was introduced in the ECMA Script 6 and they give us the modern way of defining functions in a compact manner.
// At times the arrow functions can be said to be anonymous functions.This is because they use the names of the variables they are contained in.


const sayHello = () => {
    console.log("This is an arrow function.")
}

sayHello();

console.log("======================")

// Create an arrow function that is able to find the product of three numbers.
const product = (num1, num2, num3) => {
    multiply = num1*num2*num3
    console.log("The product of the three numbers is:", multiply)
}

product(5, 10, 7)

const product = () => {

    let num1 = 5

    let num2 = 10

    let num3 = 7

    answer = num1*num2*num3

    console.log("This is the product:",answer)

}

product();