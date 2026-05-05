// Write a function to reverse a string
// Input: "hello" → Output: "olleh"

export const reverseString=(str)=>{
    return str.split('').reverse().join('')
}