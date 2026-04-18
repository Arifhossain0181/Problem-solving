//2. FizzBuzz

function fizzBuzz(n: number): void {
  for (let i: number = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

//3. Find the Largest Number in an Array

 
function findLargest(nums: number[]): number {
  let largest = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
      largest = nums[i];
    }
  }

  return largest;
}

//4. Check for Palindrome
function isPlindrome(s:string) {
    const cleanString:string = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const reversedString:string = cleanString.split('').reverse().join('');
    return cleanString === reversedString;
}
//6. Count Vowels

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
//7. Factorial Calculation
function factorial(n: number): number {
    const MAX_N = 12;
    if (n < 0 || n > MAX_N) {
        throw new Error(`Input must be between 0 and ${MAX_N}`);
    }
    if (n === 0) {
        return 1;
    }
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;


}
//8. Even or Odd List

function evenOrOddList(nums: number[]): number[] {
    return nums.filter(num => num % 2 === 0);
}
//9. Fibonacci Sequence
function fibonacci(n: number): number {
    if(n ===0) return 0;
    let restult: number[] = [0, 1];
    for(let i = 2; i <= n; i++) {
        const nextvalue = restult[i-1] + restult[i-2];
        restult.push(nextvalue);
    }
    return restult[n];
}
//11. Multiplication Table

function multiplicationTable(n: number): string[] {
  let result: string[] = [];

  for (let i = 1; i <= 10; i++) {
    result.push(`${n} x ${i} = ${n * i}`);
  }

  return result;
}

//12. Check Prime Number
function isPrime(n: number): boolean {
  if (n <= 1) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
//15. Count Occurrences of a Character
function countOccurrences(s: string, c: string): number {
  let count: number = 0;

  for (let char of s) {
    if (char === c) {
      count++;
    }
  }

  return count;
}