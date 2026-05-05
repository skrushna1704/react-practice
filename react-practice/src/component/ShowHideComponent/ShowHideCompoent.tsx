import { Button,Text } from '@chakra-ui/react';
import React, { useState } from 'react'

const ShowHideCompoent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const hahandleShowHide=()=>{
        setIsVisible(!isVisible)
    }
  return (
    <div>
      <Button onClick={hahandleShowHide}>{isVisible ? 'Hide' : 'Show'}</Button>
      {isVisible && <Text color={'red'}>Hello</Text>}
    </div>
  )
}

export default ShowHideCompoent
