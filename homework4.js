"use strict";
function checkProbabilityTheory(count) {
    let counterOdd = 0;
    let counterEven = 0;

    for (let i = 0; i < count; i++) {
        let number = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;
        console.log(`Random number ${i + 1}: ${number}`);

        let test = number % 2;
        if (test === 0) {
            counterEven++;
        } else {
            counterOdd++;
        }
    }

    let percentEven = (counterEven / count) * 100;
    let percentOdd = (counterOdd / count) * 100;

    console.log(`Generated ${count} random numbers:`);
    console.log(`Even numbers: ${counterEven} (${percentEven.toFixed(2)}%)`);
    console.log(`Odd numbers: ${counterOdd} (${percentOdd.toFixed(2)}%)`);

    if (Math.abs(percentEven - 50) < 5) {
        console.log("The percentage split is close to 50%50");
    } else {
        console.log("The percentage distribution is not close to 50%50");
    }

}
checkProbabilityTheory(5);