//Reverse a String
//Task: Write a function that takes a string and returns it reversed.

//Input: string s
//Output: string
//Constraints: s.length <= 1000.
//Edge Case: Single character strings or empty strings.
//Hint: Look into built-in string slicing or a simple loop.

function reverseString(s){
    // Using built-in string slicing
    return s.split('').reverse().join('');
}
console.log(reverseString("arif")); 
    