import React, { useRef, useState } from 'react'

const SelectText = () => {
    const selectText=useRef<HTMLInputElement>(null)
    const [text, setText] = useState('')            

    const handleSelectText=()=>{
        selectText.current?.select()
    }
    const handleSelectPerticularText=()=>{
        selectText.current?.setSelectionRange(0, 2)
    }
    const handleFocusText=()=>{
        selectText.current?.focus()
    }
    const handleCopyText=()=>{
        selectText.current?.select()
        document.execCommand('copy')
    }
    const handlePasteText=()=>{
        selectText.current?.select()
        document.execCommand('paste')
        setText(selectText.current?.value || '')

    }
  return (
    <div>
        <input type="text" ref={selectText} />
        <textarea>{selectText.current?.value}</textarea>
        <button onClick={handleSelectText}>Select Text</button>
        <button onClick={handleSelectPerticularText}>Select perticilaur Text</button>
        <button onClick={handleFocusText}>Focus Text</button>
        <button onClick={handleCopyText}>Copy Text</button>
        <button onCanPlay={handlePasteText}>Paste Text</button>
      
    </div>
  )
}

export default SelectText
