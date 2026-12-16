//to  make function on fibonacci by  using  function recursive
// function fibonacci(n){
//     if(n===0){
//         return 0;
//     }
//      if(n===1){
//         return 1;
//     }
//     else{
//         return fibonacci(n-1)+fibonacci(n-2);
//     }
// return n;
// }
// console.log(fibonacci(6));



// function factorialSum(n){
//     if(n===0){
//         return 0;
//     }
//     if(n>0){
//         return n+factorialSum(n-1);    //5+4+3+2+1+0=15
//     }   
//     return n;

// }

// console.log(factorialSum(5));


// Your final recursion challenge
// Difficulty: Hard
// Challenge: Reverse a string using recursion.

// Write a function that reverses a string without using:
// - for loops
// - while loops
// - .reverse()
// - A second function that performs the reversal

// function  stringReverse(str){
//     if(str===""){
//         return "";
//     }
//     if(str.length===1){
//         return str;
//     }
//     return  str[str.length-1]+stringReverse(str.slice(0,-1));
// }
// console.log(stringReverse("benjamin"));





function reverseFunction(str){
    if(str===""){
        return "";
    }
    if(str.length===1){
        return str[str.length-1]+ str[reverseFunction(str.slice(0,-1))];
    }
    // return str[str.length-1]+reverseFunction(str.slice(0,-1));
}
let str="Programming";

console.log(reverseFunction("Programming"));







