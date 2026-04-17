//FizzBuzz
//Task: Print numbers from 1 to n. For multiples of 3, print "Fizz"; for multiples of 5, print "Buzz"; for multiples of both, print "FizzBuzz".

//Input: integer n
//Output: Printed lines or a list of strings.
//Constraints: 1 <= n <= 100.
//Edge Case: n = 1.
//Hint: Use the modulo operator % to check for remainders.

function fizzBuzz(n){
    for(let i = 1; i <= n; i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz");
        }
        else if(i % 3 === 0){
            console.log("Fizz");

        }
        else if(i % 5 === 0){
            console.log("Buzz");
        }
        else{
            console.log(i);
        }

    }
}


const n = 15; 
console.log('FizzBuzz output for n =', n);
fizzBuzz(n);