// Check if a string is a palindrome
// Input: "racecar" → Output: true
// Input: "hello" → Output: false

export const isPalindrome=(str)=>{
    return str===str.split('').reverse().join('')
}