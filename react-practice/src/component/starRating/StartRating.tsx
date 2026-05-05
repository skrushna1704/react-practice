import { Flex, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";

const StartRating = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  
  return (
    <Flex gap={"20px"} alignItems={"center"} justifyContent={"center"} height={"100vh"} >
      {[1, 2, 3, 4, 5].map((item) => {
        const isFilled = item <= (hoverRating || rating);
        return (
          <span
            key={item}
            onClick={() => setRating(item)}
            onMouseEnter={() => setHoverRating(item)}
            onMouseLeave={() => setHoverRating(0)}
            style={{color:isFilled ? "orange" : "gray" , cursor:"pointer"}}
          >
            {isFilled ? <FaStar /> : <FaRegStar />}
          </span>
        );
      })}
      <Text>Rating: {rating}</Text>
    </Flex>
  );
};

export default StartRating;
