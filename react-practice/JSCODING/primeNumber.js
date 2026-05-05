// Check if number is prime
// Input: 7 → Output: true

export const isPrime=(num)=>{
    if(num<=1){
        return false
    }
    for(let i=2;i<num;i++){
        if(num%i===0){
            return false
        }
    }
    return true;
}