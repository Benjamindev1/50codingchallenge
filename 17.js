// Coding challenge #17
// Calculate the sum of digits
// of a positive integer number
function sumOfDigits(num){
let sum = 0;
while(num >0){
    // sum +=num % 10;
    num = Math.floor(num / 10);
}
return sum;

}
let num=12345;
console.log(sumOfDigits(num));