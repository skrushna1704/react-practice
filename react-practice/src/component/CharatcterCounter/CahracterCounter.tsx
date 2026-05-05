import { Textarea ,Text} from '@chakra-ui/react'
import React, { useState } from 'react'

// Create textarea with character counter
// Show remaining characters (max 100)
const CahracterCounter = () => {
    const [text, setText] = useState('')
    const handleChange=(e:React.ChangeEvent<HTMLTextAreaElement>)=>{
        setText(e.target.value)
    }
  return (
    <div>

        <Textarea placeholder="Enter your text" maxLength={100} value={text} onChange={handleChange} />
        <Text>Remaining characters: {100 - text.length}</Text>
    </div>
  )
}

export default CahracterCounter
