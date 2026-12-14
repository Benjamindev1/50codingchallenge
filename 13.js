// to  make function that  display  only  the  positive  number in array  use  for of 
//  function positivenumber(array1){
//     let odd=[];
//     for(let number of array1){
//         if(number >=0){
//             odd.push(number);
//         }
//     }
//     return odd;    

// }
// let array1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
// console.log(positivenumber(array1));

// our task
// Create a function called analyzeNumbers that receives an array of numbers and returns a new array containing only numbers that satisfy ALL these conditions:
// 1. The number must be positive.
// 2. The number must be even.
// 3. The number must be greater than 10.
// Important: You MUST use a for...of loop. Do not use .filter().

function analyzeNumbers(array1){
    let newarray=[];
    for(let number of array1){
        if(number>0 && number%2==0 && number>10){
            newarray.push(number);
        }
    }
    return newarray;
}
let array1=[
    2, 5, 8, 12, 15, 18, 20,
    25, 30, 35, 40, -12, -20, 50
];
console.log(analyzeNumbers(array1));