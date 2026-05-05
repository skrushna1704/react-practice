// Merge two sorted arrays
// Input: [1, 3, 5], [2, 4, 6] → Output: [1, 2, 3, 4, 5, 6]

export const mergeTwoSortedArray=(arr1,arr2)=>{
    return [...arr1,...arr2].sort((a,b)=>a-b)
}

export const mergeTwoSortedArrayReduce=(arr1,arr2)=>{
   return arr1.concat(arr2).sort((a,b)=>a-b)
}