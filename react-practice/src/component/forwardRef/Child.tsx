import React, { forwardRef , useRef} from 'react'

const Child = forwardRef<HTMLInputElement>((props, ref) => {


  return (
    <div>
        <input type="text" ref={ref}
        {...props}
        style={{
          padding: '10px',
          border: '2px solid #ccc',
          borderRadius: '4px'
        }}
        />
        <button onClick={()=>{
            if(ref){
                (ref as React.RefObject<HTMLInputElement>).current?.focus()
            }
        }}>Focus</button>
    </div>
  )
})

export default Child
