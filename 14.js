function getArray(array1){
    return array1.filter(array1, function(number){
        return number>0;
    });
}
let array1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
console.log(getArray(array1));