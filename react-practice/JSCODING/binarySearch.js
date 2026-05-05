// Implement binary search algorithm
// Input: [1, 2, 3, 4, 5], target: 3 → Output: 2 (index)

export const binarySearch=(arr, target)=>{
    for(let i=0; i<arr.length;i++){
        if(arr[i]===target){
            return i;
        }
    }
    return -1;
}
