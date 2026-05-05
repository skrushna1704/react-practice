// Create your own version of Promise


export const myPromise =new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Promise resolved")
    },1000)
})

myPromise.then((result)=>{
    console.log(result)
})

myPromise.catch((error)=>{
    console.log(error)
})  