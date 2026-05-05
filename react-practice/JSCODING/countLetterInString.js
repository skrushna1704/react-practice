// Compress string using counts
// Input: "aaabbbcc" → Output: "a3b3c2"


export const countLetterInString=(str)=>{
    let result=""
    let count=1
    for(let i=0; i<str.length;i++){
        if(str[i]===str[i+1]){
            count++
        } else {
            result += str[i] + (count > 1 ? count : "")
            count = 1
        }
    }
    return result
}