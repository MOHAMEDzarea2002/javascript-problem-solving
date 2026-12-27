// Sum all the numbers of a given array ( cq. list ), except the highest and the lowest element ( by value, not by index! ).

// check if empty value return 0
//  check in the array if the number is the highest or lowest number
//  if it is not the highest or lowest number add it to the sum

const arr = [6, 2, 1, 8, 10];

function sumArray(arr) {
  // check if it is empty return 0
  if (arr.length <= 0) {
    return 0;
  }

  let sum = 0;
  let highest = arr[0];
  let lowest = arr[0];

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (arr[i] > highest) {
      highest = arr[i];
    }
    if (arr[i] < lowest) {
      lowest = arr[i];
    }
  }

  return sum - highest - lowest;
}

console.log(sumArray([6, 2, 1, 8, 10])); // Output: 16
console.log(sumArray([1, 2, 3, 4, 5])); // Output: 9
console.log(sumArray([5, 5, 5, 5, 5])); // Output: 15

function sumArray(arr) {
  if(arr.length < null){
    return 0
  }

let maxValue = Math.max(...arr);
let minValue = Math.min(...arr);

let filterArray = arr.filter(num => num !== maxValue && num !== minValue);
return filterArray.reduce((acc, curr) => acc + curr, 0);

}
console.log(sumArray([6, 2, 1, 8, 10])); // Output: 16
