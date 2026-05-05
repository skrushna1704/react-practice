// Count number of vowels in a string
// Input: "hello world" → Output: 3

// Option 1: Using for loop with includes (current)
export const vowelsInString = (str) => {
    const vowels = ['a', 'e', 'i', 'o', 'u']
    let count = 0
    for(let i = 0; i < str.length; i++){
        if(vowels.includes(str[i].toLowerCase())){
            count++
        }
    }
    return count
}

// Option 2: Using regex match
export const vowelsInStringRegex = (str) => {
    const matches = str.match(/[aeiou]/gi)
    return matches ? matches.length : 0
}

// Option 3: Using filter and split
export const vowelsInStringFilter = (str) => {
    const vowels = ['a', 'e', 'i', 'o', 'u']
return str.split('').filter((char)=>vowels.includes(char.toLowerCase())).length
}

// Option 4: Using reduce
export const vowelsInStringReduce = (str) => {
    const vowels = ['a', 'e', 'i', 'o', 'u']
    return str.toLowerCase().split('').reduce((count, char) => {
        return vowels.includes(char) ? count + 1 : count
    }, 0)
}

// Option 5: Using for...of loop
export const vowelsInStringForOf = (str) => {
    const vowels = ['a', 'e', 'i', 'o', 'u']
    let count = 0
    for(const char of str.toLowerCase()){
        if(vowels.includes(char)){
            count++
        }
    }
    return count
}

// Option 6: Using replace with regex
export const vowelsInStringReplace = (str) => {
    return str.length - str.replace(/[aeiou]/gi, '').length
}