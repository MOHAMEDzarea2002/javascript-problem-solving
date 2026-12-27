// You get an array of numbers, return the sum of all of the positives one


// array loop
// check if the number is positive
// initValue sum = 0
// if it is positive add it to the sum


const array = [1, -4, 7, 12];

// The first method
function positiveSum(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
      if(arr[i] > 0){
        sum += arr[i];
      }
}
    return sum;
}
console.log(positiveSum(array));


// The second method
function positiveSum (arr){
  return arr.filter((num)=>num > 0).reduce((acc,cur)=> acc+cur ,0)
}
 console.log(positiveSum(array))
