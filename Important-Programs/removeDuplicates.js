/*

let numbers = [1, 2, 3, 2, 4, 5, 3, 6];
let uniqueNumbers = [...new Set(numbers)];
console.log(uniqueNumbers);

let names = ["Alice", "Bob", "Charlie", "Alice", "David", "Bob"];
let uniqueNames = [...new Set(names)];
console.log(uniqueNames);

*/

let numbers = [1, 2, 3, 2, 4, 5, 3, 6 ,8,9,2];
let unique = [];

for (let i = 0; i < numbers.length; i++) {
  if (!unique.includes(numbers[i])) {
    unique.push(numbers[i]);
  }
}

console.log(unique); // [1, 2, 3, 4, 5, 6]