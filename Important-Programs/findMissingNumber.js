const arr =[1,2,4,5];
const n = arr.length + 1; // Since one number is missing, the length of the array is n-1
let total = (n * (n + 1)) / 2;
let sum = 0;
for (let i = 0; i < arr.length; i++) {
     sum = sum + arr[i]
}
let missingNumber = total - sum;

console.log("The missing number is: " + missingNumber);

