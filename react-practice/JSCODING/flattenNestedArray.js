// Flatten a deeply nested array
// Input: [1, [2, [3, [4, 5]]]] → Output: [1, 2, 3, 4, 5]

export const flattenNestedArray=(arr)=>{
    return [...arr].flat(Infinity)
}