// function that  check  bollen prime number 
function checkPrimNumber(n){
    let prime=[];
    for(number of n){
        if(n%number===0 && n%1===0){
        return true

        }else{
            return false;
        }
        
    }
    return n;
}
let n=[1,2,3,4,5,6,7,8,9];
console.log(checkPrimNumber(n));