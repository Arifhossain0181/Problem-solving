//Find the Largest Number in an Array
//Task: Given an array of integers, return the largest value.

//Input: int[] nums
//Output: integer
//Constraints: Array will have at least one element.
//Edge Case: Array with all negative numbers.
//Hint: Initialize a variable with the first element of the array.

 
function findLargest(nums: number[]): number {
  let largest = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
      largest = nums[i];
    }
  }

  return largest;
}
 const nums :number[] = [3, 5, 7, 2, 8];
 console.log('Largest number in the array is:', findLargest(nums));