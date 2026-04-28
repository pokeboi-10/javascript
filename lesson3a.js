// Javascript for loop.
// Loops are used to iterate through something a number of times.
// Structure of for loops.
// 1. for keyword followed by parenthesis.
// initialisation;condition;increment

for (let i = 0; i <= 10; i++){
    console.log("New value of i is:", i)
}

console.log("=====================")
let m = 0

for (let m = 0; m <= 10; m++){
    if (m == 6){
        console.log("The new value is six")
    }
    else{
        console.log("The new value is:", m)
    }
}

console.log("======================")


for (let year = 2000; year <= 2026; year++) {
    if ((year % 4 === 0 && year % 100 !== 0)||(year % 400 === 0)){
        console.log("This is a leap year:",year)
    }
}
