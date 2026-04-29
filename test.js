// Write a function that prints numbers from 1 to n, but for multiples of three print "Fizz"  and for multiples of 5, print"Buzz".For numbers which are multiples of both 3 and 5, print "FizzBuzz".

for (let n = 1; n <= 50; n++){
    if (n % 3 === 0 && n % 5 === 0){
        console.log("FizzBuzz")
    }
    else if(n % 5 === 0){
        console.log("Buzz")
    }
    else if(n % 3 === 0){
        console.log("Fizz")
    }
    else {
        console.log("The new value af n is:", n)}
}