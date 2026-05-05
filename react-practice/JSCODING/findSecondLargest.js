// Find second largest number in array
// Input: [1, 5, 3, 9, 2] → Output: 5

export const findSecondLargest=(arr)=>{
    return arr.sort((a,b)=>b-a)[1]
}
