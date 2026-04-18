// Count Vowels
//Task: Count how many vowels (a, e, i, o, u) are in a given string.

//Input: string s
//Output: integer
//Constraints: s contains English letters and spaces.
//Edge Case: String with no vowels.
//Hint: Iterate through the string and check if each character is in a "vowel" set. 

function countVowels(s: string): number {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    let count = 0;
    for (const char of s.toLowerCase()) {
        if(vowels.has(char)) {
            count++;
        }

    }
    return count;
}
const  input = "Hello World";
console.log(countVowels(input)); // Output: 3