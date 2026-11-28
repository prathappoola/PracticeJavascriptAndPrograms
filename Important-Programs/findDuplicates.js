/*
const numbers = [1, 2, 3, 2, 4, 5, 3, 6];

const duplicates = numbers.filter(
    (value, index) => numbers.indexOf(value) !== index
);

console.log([...new Set(duplicates)]);

*/

const numbers =[1,2,4,5,2,4,2,5,4]
const duplicates = [];

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    // Check if the numbers match AND aren't already recorded
    if (numbers[i] === numbers[j] && !duplicates.includes(numbers[i])) {
      duplicates.push(numbers[i]);
    }
  }
}

console.log(duplicates); 
