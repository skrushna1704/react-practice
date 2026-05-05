import React, { useState } from "react";
import { Button, Text } from "@chakra-ui/react";

const ToggleComponent = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle=()=>{
    setIsOn(!isOn)
  }

  return (
    <div>
      <Text color={isOn ? "green" : "red"}>Status: {isOn ? "On" : "Off"}</Text>
      <Button onClick={handleToggle} backgroundColor={isOn ? "green" : "red"}>Toggle</Button>
    </div>
  );
};

export default ToggleComponent;
