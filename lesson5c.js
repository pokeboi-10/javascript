// Exporting modules.
// We export modules so we can use them in other files/modules in our programs.

export const calculator = (x, y) =>{
    let difference = x - y

    console.log("The difference of the two numbers is:" ,difference)
};

const bmi = (weight, height) => {
    let answer = weight / (height **2)
    console.log("The bmi of the person is:",answer,"Kg/m\u00B2")
};

export{bmi}