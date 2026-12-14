// average of  number in array
function average(array1){
    let sum=0;
    for(let i=0;i<array1.length;i++){
        sum+=array1[i];
    }
    return sum/array1.length;
}
var array1=[1,3,9,15,90];
console.log(average(array1));
