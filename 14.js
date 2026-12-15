//write  function that  display  only  positive  number   use .filter()
function positiveNumbers(array1){
    array1.filter(function(element){
        return element<0;
    });
}
let array1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
console.log(positiveNumbers(array1));

