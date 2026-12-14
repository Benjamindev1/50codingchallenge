// to  make function that  display  only  the  positive  number in array  use  for of 
 function positivenumber(array1){
    let odd=[];
    for(let number of array1){
        if(number >=0){
            odd.push(array1);
        }
    }
    return odd;    

}
let array1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
console.log(positivenumber(array1));