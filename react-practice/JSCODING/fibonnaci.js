// Generate first n Fibonacci numbers
// Input: 5 → Output: [0, 1, 1, 2, 3]

export const fibonacci=(num)=>{
    let fib=[0,1]
    for(let i=2;i<num;i++){
        fib[i]=fib[i-1]+fib[i-2]
        //fib[2]=fib[2-1]+fib[2-2] = 1+0 = 1
        //fib[3]=fib[3-1]+fib[3-2] = 1+1 = 2
        //fib[4]=fib[4-1]+fib[4-2] = 2+1 = 3
        //fib[5]=fib[5-1]+fib[5-2] = 3+2 = 5
    }
    return fib
}
