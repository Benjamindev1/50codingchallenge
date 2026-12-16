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

function factorialSum(n){
    if(n===0){
        return 0;
    }
    if(n>0){
        return n+factorialSum(n-1);    //5+4+3+2+1+0=15
    }   
    return n;

}

console.log(factorialSum(5));

