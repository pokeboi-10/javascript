// NHIF Premium Rates.

let income = 110000

if (income <= 5999) {
    console.log(150)
}
else if (income >= 6000 && income <= 7999) {
    console.log(300)
}
else if (income >= 8000 && income <= 11999) {
    console.log(400)
}
else if (income >= 12000 && income <= 14999) {
    console.log(500)
}
else if (income >= 15000 && income <= 19999) {
    console.log(600)
}
else if (income >= 20000 && income <= 24999) {
    console.log(750)
}
else if(income >= 25000 && income <= 29999) {
    console.log(850)
}
else if(income >= 30000 && income <= 49999) {
    console.log(1000)
}
else if(income >= 50000 && income <= 99999) {
    console.log(1500)
}
else{
    console.log(2000)
}