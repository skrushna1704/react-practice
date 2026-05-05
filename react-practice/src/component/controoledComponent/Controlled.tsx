import React, { useState } from "react";
import { Button, Flex, Input, Text, Box } from "@chakra-ui/react";

const Controlled = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });
  const [error, setError] = useState({
    name: "",
    email: "",
    age: "",
  });
  const [userList, setUserList] = useState<
    { name: string; email: string; age: string }[]
  >([]);

  const validateForm = (): boolean => {
    const newError = {
      name: "",
      email: "",
      age: "",
    };
    let hasError = false;
    if (!formData.name) {
      newError.name = "Name is required";
      hasError = true;
    }
    if (!formData.email) {
      newError.email = "Email is required";
      hasError = true;
    }
    if (!formData.age) {
      newError.age = "Age is required";
      hasError = true;
    }
    setError(newError);
    return hasError;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
    setError({
      name: "",
      email: "",
      age: "",
    });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      return;
    }
    setUserList((prevList) => [...prevList, formData]);
    setFormData({ name: "", email: "", age: "" });
  };
  const disableButton=Object.values(error).some(error=>error!="");

  return (
    <Flex flexDir={"column"} gap={"0px"}>
      <form onSubmit={handleSubmit}>
        <Flex flexDir={"column"} gap={"20px"} mb={"50px"}>
          <Input
            placeholder="Enter your name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />
          {error.name && <Text color={"red"}>{error.name}</Text>}
          <Input
            placeholder="Enter your email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          {error.email && <Text color={"red"}>{error.email}</Text>}
          <Input
            placeholder="Enter your age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
          />
          {error.age && <Text color={"red"}>{error.age}</Text>}
        </Flex>
        <Button type="submit" disabled={disableButton}>Submit</Button>
      </form>
      {userList.map((user) => (
        <Box
          key={user.name}
          border={"1px solid black"}
          p={"10px"}
          borderRadius={"10px"}
        >
          <Text>{user.name}</Text>
          <Text>{user.email}</Text>
          <Text>{user.age}</Text>
        </Box>
      ))}
    </Flex>
  );
};

export default Controlled;
