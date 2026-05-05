
import { useReducer } from 'react'
import React from 'react'

const UseReducerExample = () => {
    const initialState={
        count:0
    }
    const reducer=(state:any, action:any)=>{
        switch(action.type){
            case "increment": return {count:state.count+1}
            case "decrement": return {count:state.count-1}
            default: return state
        }
    }
        const [state, dispatch]=useReducer(reducer,initialState)
  return (
    <div>
        <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
        <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
        <p>Count: {state.count}</p>
      
    </div>
  )
}

export default UseReducerExample
