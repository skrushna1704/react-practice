import { Button, Box, Text, Flex } from '@chakra-ui/react';
import { useState } from 'react';

// Create modal that opens/closes
// Click outside to close

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      {isOpen && (
        <Box
          position="fixed"
          top={0}
          left={0}
          width="100%"
          height="100%"
          bgColor="rgba(0,0,0,0.5)"
          zIndex={1000}
          display="flex"
          alignItems="center"
          justifyContent="center"
          onClick={handleBackdropClick}
        >
          <Box
            bg="white"
            p="30px"
            borderRadius="10px"
            minW="400px"
            maxW="90%"
            position="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Flex justifyContent="space-between" alignItems="center" mb="20px">
              <Text fontSize="xl" fontWeight="bold">Modal Title</Text>
              <Button size="sm" onClick={handleClose}>×</Button>
            </Flex>
            <Text>This is the modal content. Click outside or the close button to close.</Text>
          </Box>
        </Box>
      )}
    </div>
  );
};

export default Modal;
