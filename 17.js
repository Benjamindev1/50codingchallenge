// Coding challenge #17
// Calculate the sum of digits
// of a positive integer number
// function sumOfDigits(num){
// let sum = 0;
// while(num >0){
//     sum +=num % 10;
//     num = Math.floor(num / 10);
// }
// return sum;

// }
// let num=12345;
// console.log(sumOfDigits(num));

// Count the digits of a number.

// Write a JavaScript function that counts how many digits are in a positive integer.

// Example:
// let number = 58321;

function countDigits(num){
    let count=0;
    while(num >0){
        count ++;
        num = Math.floor(num / 10);
    }


    return count;
}
let number = 58321;
console.log(countDigits(number));// 5



function countDigitsRecursive(num) {
    // if(num ===0){
        return 0;
    }
    if(num < 10){
        retuurn 1;
    }


    function countDigitsRecursive(num) {

    }

    return 1 + countDigitsRecursive(Math.floor(num / 10));