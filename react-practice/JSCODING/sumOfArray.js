// Calculate sum of all elements in array
// Input: [1, 2, 3, 4, 5] → Output: 15

export const sumOfArray=(arr)=>{
    return arr.reduce((acc, curr)=> acc + curr, 0)
}