// function that  check array  and only  return positive number 
function oddnumber(arr1){
    let odd=[];
    for(let i=0;i<arr1.length;i++){
        if(arr1[i]<0){
            odd.push(arr1[i]);
        }
    }
    return odd;
}

let arr1=[1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
console.log(oddnumber(arr1));