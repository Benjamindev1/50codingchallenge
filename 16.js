// function that  check  bollen prime number 
// function checkPrimNumber(n){
//     let prime=[];
//     for(number of n){
//         if(n%number===0 && n%1===0){
//         return prime.push(number);

//         }
//         else{
//             return "";
//         }
//     }
//     return n;
// }
// let n=[1,2,3,4,5,6,7,8,9];
// console.log(checkPrimNumber(n));


function checkPrimeNumber(n) {
    if (n <= 1) {
        return false;
    }

    for (let number = 2; number <= Math.sqrt(n); number++) {
        if (n % number === 0) {
            return false;
        }
    }

    return true;
}
let n=7;
console.log(checkPrimeNumber(n));