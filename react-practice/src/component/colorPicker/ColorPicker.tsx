import { Button,Box } from '@chakra-ui/react';
import React, { useState } from 'react'
// import namer from 'color-namer';

// Change background color based on button clicks
// Red, Green, Blue buttons

const randomColor=()=>{
    return `#${Math.floor(Math.random()*16777215).toString(16)}`;
}

const ColorPicker = () => {
    const [color, setColor] = useState(randomColor());


// const color = randomColor();
// const result = namer(color);
// console.log(result.pantone[0].name); // → "Bondi Blue"

  return (
    <div>
        <Button onClick={()=>setColor(randomColor())} background={color}>{color}</Button>

        <Box background={color} w={"100px"} h={"100px"} borderRadius={"10px"} border={"1px solid black"}></Box>
      </div>
    );
  };

export default ColorPicker;
