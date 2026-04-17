function isPlindrome(s:string) {
    const cleanString:string = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const reversedString:string = cleanString.split('').reverse().join('');
    return cleanString === reversedString;
}

const testString: string = "madam";
console.log(`Is "${testString}" a palindrome?`, isPlindrome(testString)); 
