import React, { useRef } from 'react'
import Child from './Child'

const Parent = () => {
    const parentRef=useRef<HTMLInputElement>(null)
    const handleClick=()=>{
        console.log(parentRef.current)
    }
  return (
    <div>
        <h1>Parent</h1>
        <Child ref={parentRef}/>
        <input type="text" ref={parentRef}/>
        <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default Parent
