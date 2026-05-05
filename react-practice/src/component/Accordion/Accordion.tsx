// Create accordion that expands/collapses sections
import { Box, Flex, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Accordion = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Flex>
        <Box onClick={()=>setIsOpen(!isOpen)}
          border={"1px solid gray"}
          borderRadius={"10px"}
          p={"10px"}
          cursor={"pointer"}
          bgColor={isOpen ? "gray" : "white"}
          w={'100%'}
          h={"auto"}
        >
          <Flex justifyContent={"space-between"} alignItems={"center"}>
            <Text>{isOpen ? "Collapse" : "Expand"}</Text>
            {isOpen ? <FaChevronDown /> : <FaChevronUp />}
          </Flex>
          {isOpen?<Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis quo harum amet explicabo totam voluptas obcaecati, atque illo excepturi cum ullam maiores consectetur eum magnam assumenda similique, expedita tempora! Deserunt.</Text>:<></>}
        </Box>
    </Flex>
  );
};

export default Accordion;
