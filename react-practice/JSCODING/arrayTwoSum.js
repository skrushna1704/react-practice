// Find two numbers that add up to target
// Input: [2, 7, 11, 15], target: 9 → Output: [0, 1]

export const arrayTwoSum=(arr, target)=>{
    for(let i=0; i<arr.length;i++){
        for(let j=1;j<arr.length;j++){
            if(arr[i]+arr[j]===target){
                return [i, j];
            }
        }
    }
    return [];
}

