// Create your own implementation of map method


export const map=(arr, callback)=>{
    let result=[ ]
    for (let i=0; i<arr.length;i++){
          result.push(callback(arr[i],i,arr))
    }
    return result;
}

export const mapReduce=(arr, callback)=>{
    return arr.reduce((acc,curr)=>{
        acc.push(callback(curr,index,arr))
        return acc
    },[]);
}