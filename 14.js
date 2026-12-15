//write  function that  display  only  positive  number   use .filter()
// function positiveNumbers(array1){
//     return array1.filter(function(number){
//         return number>0;
//     });
// }
// let array1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
// console.log(positiveNumbers(array1));



// also  add function that  check  in array  and  display  maximum number 
// function checkMaximum(array2){
// let max=array2[0];
// for(let number of array2){
// if(number>max){
//     max=number;
// }
// }
// return max;
// }
// let array2=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
// console.log(checkMaximum(array2));

// to  make function that  display  Fibonacci  without  use  function recursive 
let first=0;
let  second=1;
let next=first+second;
let fibonacci=[first,second];
for(let i=2;i<10;i++){
    first=second;
    second=next;
    next=first+second;
    fibonacci.push(next);
}
console.log(fibonacci);
