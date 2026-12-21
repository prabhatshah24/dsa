/**
Problem: Maximum Element in Array
Given an array of numbers as input—such as [3, 7, 2, 9, 1]—the problem asks you to find and return the largest element in the array.

Approach:
take first element as max then compare with next if greter than current max then replace with it and in last return it.

Time Complexity: O(n)
Space Complexity: O(1)

Key Learning:


 */

function max(arr) {
  let maxElement = arr[0];

  for (let i = 1; i <= arr.length; i++)
    maxElement = maxElement < arr[i] ? arr[i] : maxElement;

  return maxElement;
}

console.log(max([3, 7, 2, 9, 1]));
console.log(max([-1, 7, 2, 9, 1]));
console.log(max([3, 7, 2, 9, 1]));
