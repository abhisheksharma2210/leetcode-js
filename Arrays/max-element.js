// Problem: Find Maximum Element in Array
// Platform: Custom / Practice
// Difficulty: Easy

// Description:
// Given an array of numbers, return the maximum element.

// Example:
// Input: [10, 20, 30, 40]
// Output: 40

// Approach:
// - Use reduce() method
// - Compare values using Math.max()
// - Initialize with -Infinity to handle negative values

// Time Complexity: O(n)
// Space Complexity: O(1)

// Code:
const numbers = [10, 20, 30, 40];

const max = numbers.reduce((a, b) => {
  return Math.max(a, b);
}, -Infinity);

console.log("Maximum value:", max);
