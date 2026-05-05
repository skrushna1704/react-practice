// Print numbers 1-100
// For multiples of 3: print "Fizz"
// For multiples of 5: print "Buzz"
// For multiples of both: print "FizzBuzz"

export const fizzBuzz=(num)=>{
    for(let i=1;i<=num;i++){
        if(i%3===0 && i%5===0){
            console.log(i,"FizzBuzz")
        }else if(i%3===0){
            console.log(i,"Fizz")
        }else if(i%5===0){
            console.log(i,"Buzz")
        }else{
            console.log(i,"Number")
        }
    }
}
