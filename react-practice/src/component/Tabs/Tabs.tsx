import { Button, Flex, Text, Box } from "@chakra-ui/react";
import { useState } from "react";
import type { ReactNode } from "react";

// Create tabs component
// Switch between different content sections

const Tabs = () => {
  const tabs = ["Home", "About", "Contact"];
  const [activeTab, setActiveTab] = useState(0);

  const tabContents: ReactNode[] = [
    <div>
      <Text fontSize="xl" fontWeight="bold" mb="10px">Welcome to Home</Text>
      <Text>This is the Home page content. You can add any component here!</Text>
    </div>,
    <div>
      <Text fontSize="xl" fontWeight="bold" mb="10px">About Us</Text>
      <Text>This is the About section. You can render any React component here.</Text>
      <Box mt="10px" p="10px" bg="blue.100" borderRadius="5px">
        <Text>Example: A styled box component</Text>
      </Box>
    </div>,
    <div>
      <Text fontSize="xl" fontWeight="bold" mb="10px">Contact</Text>
      <Text>Contact us for more information.</Text>
      <Flex gap="10px" mt="10px">
        <Button size="sm">Email</Button>
        <Button size="sm">Phone</Button>
      </Flex>
    </div>
  ];

  return (
    <Flex flexDir="column" gap="20px" p="20px">
      <Flex gap="10px">
        {tabs.map((tab, index) => (
          <Button
            key={index}
            onClick={() => setActiveTab(index)}
            colorScheme={activeTab === index ? "blue" : "gray"}
          >
            {tab}
          </Button>
        ))}
      </Flex>
      <Box p="20px" border="1px solid" borderColor="gray.300" borderRadius="8px">
        {tabContents[activeTab]}
      </Box>
    </Flex>
  );
};

export default Tabs;
