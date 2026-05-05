// Calculate factorial of a number
// Input: 5 → Output: 120

export const factorial=(num)=>{
    let fact=1;
    for(let i=1;i<=num;i++){
        fact=fact*i
    }
    return fact
}

export const factorialRecursive=(num)=>{
    if(num===0){
        return 1
    }
    return num*factorialRecursive(num-1)
}


export const factorialReduce=(num)=>(Array.from({length:num},(_,i)=>i+1)).reduce((acc,curr)=>acc*curr,1)  