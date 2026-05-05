import { Box, Button, Flex ,Text} from "@chakra-ui/react";
import React, { useMemo, useState } from "react";

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState(1);
  console.log("currentPage",currentPage)
  const totalPerPage = 5;
  const items = useMemo(
    () => Array.from({ length: 50 }, (_, i) => `item per Page${i + 1}`),
    []
  );
  const totalPages = Math.ceil(items.length / totalPerPage);
  const ItemsToDisplay = useMemo(
    () =>
      items.slice((currentPage - 1) * totalPerPage, currentPage * totalPerPage),   // (0,5) (10,15)(16,20)(21,25)(26,30)(31,35)(36,40)(41,45)(46,50)
    [currentPage, items]
  );

  return (
    <div>
      <Box>
        {ItemsToDisplay.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </Box>
      <Flex justifyContent={"center"} alignItems={"center"} gap={"40px"} mt={'30px'}>
        <Button onClick={()=>setCurrentPage((prev)=>Math.max(1,prev-1))} disabled={currentPage === 1}>Prev</Button>
        <Text>{currentPage} / {totalPages}</Text>
        <Button onClick={()=>setCurrentPage((prev)=>Math.min(totalPages,prev+1))} disabled={currentPage === totalPages}>Next</Button>
      </Flex>
    </div>
  );
};

export default Pagination;
