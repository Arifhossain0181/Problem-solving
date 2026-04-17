// Sum of Array Elements
//Task: Calculate the total sum of all numbers in an array.

//Input: int[] nums
//Output: integer
//Constraints: nums.length <= 500.
//Edge Case: Empty array (should return 0).
//Hint: Use an accumulator variable inside a loop.

function sumOfArrayElements(nums: number[]): number {
    let sum = 0; // Initialize sum to 0
    for(let i = 0; i < nums.length; i++) {
        sum += nums[i]; // Add each element to the sum
    }
    return sum; 
}
const testArray = [1, 2, 3, 4, 5];
console.log(sumOfArrayElements(testArray)); // Output: 15