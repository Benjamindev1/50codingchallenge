// function that  check  bollen prime number 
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