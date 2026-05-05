import React, { useState } from 'react'

const CounterButton = () => {
    const [count, setCount]=useState(0);

    const handleClick = (type: string): void => {
        switch(type){
            case 'increment':
                setCount((prev)=>prev+1);
                break;
            case 'decrement':
                if(count>0){
                    setCount((prev)=>prev-1);
                }
                else{
                    alert('Count is already 0');
                }
                break;
            case 'reset':
                setCount(0);
                break;
            default:
                setCount((prev)=>prev);
                break;
        }
    }


  return (
    <div>
        <h1>{`count Value: ${count}`}</h1>
        <button onClick={() => handleClick('increment')}>Increment</button>
        <button onClick={() => handleClick('decrement')}>Decrement</button>
        <button onClick={() => handleClick('reset')}>Reset</button>
    </div>
  )
}

export default CounterButton
