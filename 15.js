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




// function recusive  that  reverses a string without using loops or built-in reverse methods. The function takes a string as input and returns the reversed string by recursively calling itself until the base case is reached.
// function reverseFunction(str){
//     if(str===""){
//         return "";
//     }
//     if(str.length===1){
//        return str;
//     }
//     return str[str.length-1]+ reverseFunction(str.slice(0 ,-1));
// }
// console.log(reverseFunction("Programming"));

// Question 1: Fibonacci using recursion.
// function fibonacci(n){
//     // let a=0;
//     // let b=1;
//     // let c=a+b;
//     if(n===0){
//         return 0;
//     }
//     if(n===1){
//         return 1;
//     }
//     return fibonacci(n-1)+fibonacci(n-2);
// }
// console.log(fibonacci(6));

// // 2: Factorial recursion.
// function factirial(n){
//     if(n==0){
//         return 1;
//     }
//     if(n>0){
//         return n*factirial(n-1);//5*4*3*2*1=120

//     }
//     return n;
// }
// console.log(factirial(5));
// Question 3: Sum of numbers using recursion
// function sumOfNumbers(n){
//     if(n===0){
//         return 0;
//     }
//     if(n>0){
//         return n+sumOfNumbers(n-1); //5+4+3+2+1+0=15
//     }
//     return n;

// }
// console.log(sumOfNumbers(5));


function reverseStringi(str){
    if(str===""){
        return "";
    }
    if(str.length===1){
        return str;
    }
    return str[str.length-1] + reverseStringi(str.slice(0,-1));

}
console.log(reverseStringi("Benjamin"));





