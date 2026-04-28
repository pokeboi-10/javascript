// Arrow functions with parameters.

const greet = (name) => {
    console.log(" Hello " + name + " How have you been? I trust that you are good. ")
}

greet("Pokeboi");
console.log("==========================")
// Example 2
// Below is a function to find the area of acircle.

const circlearea = (pi, radius) => {
    let area = pi*radius*radius
    console.log("The area of the circle is:" + area + "cm\u00B2")
}

circlearea(3.142, 14)

console.log("=================================")
// Come up with your own arrow function that uses 3 parameters.
