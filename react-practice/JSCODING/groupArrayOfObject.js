// Group array of objects by property
// Input: [{name: "John", age: 25}, {name: "Jane", age: 25}]
// Group by age


export const groupArrayOfObject=(arr,property)=>{
    return arr.reduce((acc,curr)=>{
        acc[curr[property]] = [...(acc[curr[property]] || []), curr]
        return acc
    },{})
}