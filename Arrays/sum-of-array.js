// Problem: Sum of All Elements in Array
// Platform: Custom / Practice
// Difficulty: Easy

// Description:
// Given an array of numbers, return the sum of all elements.

// Example:
// Input: [10, 20, 30, 40]
// Output: 100

// Approach:
// - Use reduce() method
// - Add each element to accumulator
// - Initialize with 0

// Time Complexity: O(n)
// Space Complexity: O(1)

// Code:
const numbers = [10, 20, 30, 40];

let total = numbers.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log("Total sum:", total);