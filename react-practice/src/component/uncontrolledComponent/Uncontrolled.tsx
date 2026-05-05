import React, { useRef } from 'react'

const Uncontrolled = () => {
    const nameRef=useRef<HTMLInputElement>(null)
    const emailRef=useRef<HTMLInputElement>(null)
    const ageRef=useRef<HTMLInputElement>(null)

    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        console.log(nameRef.current?.value,emailRef.current?.value,ageRef.current?.value)
    }

  return (
    <div>
        <form onClick={handleSubmit}>
            <input type="text" ref={nameRef} />
            <input type="email" ref={emailRef} />
            <input type="number" ref={ageRef} />
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Uncontrolled
