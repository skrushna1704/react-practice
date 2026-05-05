// Create a deep clone of an object (handle nested objects/arrays)
// Input: {a: 1, b: {c: 2}} → Output: new object with same structure


export const deepCloneObject=(obj)=>{
    return JSON.parse(JSON.stringify(obj))
}