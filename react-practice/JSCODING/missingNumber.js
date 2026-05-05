// Find missing number in array from 1 to n
// Input: [1, 2, 4, 5, 6] → Output: 3

// export const missingNumber=(arr)=>{
//     const n = arr.length + 1
//     const expectedSum = (n * (n + 1)) / 2
//     const actualSum = arr.reduce((acc, curr)=> acc + curr, 0)
//     return expectedSum - actualSum
// }

export const missingNumber=(arr)=>{
   for(let i=0;i<arr.length;i++){
    if(arr[i]!==i+1){
        return i+1
    }
   }
   return arr.length+1
}