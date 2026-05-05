import React from 'react'

const FormDataApi = () => {
const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const formData=new FormData(e.target as HTMLFormElement)
    const data=Object.fromEntries(formData.entries())
    console.log(data)
}
  return (
    <div>
        <form onClick={handleSubmit}>
            <input type="text" name="name" />
            <input type="email" name="email" />
            <input type="number" name="age" />
            <button type="submit">Submit</button>
        </form>


    </div>
  )
}

export default FormDataApi
