import { Box, Input } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

const ListItem = [
  "banana",
  "apple",
  "orange",
  "pineapple",
  "mango",
  "strawberry",
  "cherry",
  "grape",
  "watermelon",
  "melon",
  "sitafal",
];

const SearchFilterDebounce = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(()=>{
    const timer=setTimeout(()=>{
      setDebouncedSearch(search)
    },500)
    return ()=>clearTimeout(timer)
  },[search])

  const filteredItem = ListItem.filter((item) =>
    item.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
  };

  return (
    <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
      <Input
        type="text"
        placeholder="Search"
        value={search}
        onChange={handleSearch}
       
      />
  

      {/* Show both search and debounced search for demonstration */}
      <div>
        <Box
        border={'1px solid black'}
        p={'10px'}
        borderRadius={'10px'}
        >
        <h4>Typing: "{search}" </h4>
        </Box>
        <Box   border={'1px solid black'}
        p={'10px'}
        borderRadius={'10px'}>
        <h4>Debounced Filtering: "{debouncedSearch}" </h4>
        </Box>
      </div>
      {filteredItem.map((item) => (
        <div key={item}>{item}</div>
      ))}

      <p>Found {filteredItem.length} items</p>
    </div>
  );
};

export default SearchFilterDebounce;
