// Problem: Prefix Sum (Running Sum of Array)
// Platform: Custom / Practice
// Difficulty: Easy

// Description:
// Given an array, return its prefix sum array where each element
// at index i is the sum of elements from index 0 to i.

// Example:
// Input: [10, 20, 30, 40]
// Output: [10, 30, 60, 100]

// Approach:
// - Create a new array 'prefix'
// - First element same as original array
// - For each index i:
//   prefix[i] = prefix[i-1] + arr[i]

// Time Complexity: O(n)
// Space Complexity: O(n)

// Code:
function prefixSum(arr){
    let prefix = [];
    prefix[0] = arr[0];

    for (let i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }

    return prefix;
}

console.log(prefixSum([10, 20, 30, 40]));