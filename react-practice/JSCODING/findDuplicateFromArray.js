// Find all duplicate elements in array
// Input: [1, 2, 3, 2, 4, 3] → Output: [2, 3]

export const findDuplicateFromArray=(arr)=>{
    return arr.filter((item, index)=>arr.indexOf(item)!==index)
}