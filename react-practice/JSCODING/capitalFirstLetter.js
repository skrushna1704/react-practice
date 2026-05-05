// Capitalize first letter of each word
// Input: "hello world" → Output: "Hello World"

export const capitalFirstLetter=(str)=>{
    return str.split(' ').map((word)=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ')
}