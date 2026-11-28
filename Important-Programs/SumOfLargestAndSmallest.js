function sumOfLargestAndSmallest(arr) {
    if (!arr || arr.length === 0) return 0;
    
    // Find the minimum and maximum values using the spread operator
    const smallest = Math.min(...arr);
    const largest = Math.max(...arr);
    
    // Return their sum
    return smallest + largest;
}

// Example usage:
const numbers = [4, 10, 15, 45];
console.log(sumOfLargestAndSmallest(numbers));
