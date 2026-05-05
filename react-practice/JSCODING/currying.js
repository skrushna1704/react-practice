// Implement function currying
// sum(1)(2)(3) should return 6

export const currying=(fn)=>{
    return function(a){
        return function(b){
            return function(c){
                return fn(a,b,c);
            }
        }
    }
}