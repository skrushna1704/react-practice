import { Box ,Text,Flex} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

interface UsersData {
  id: number;
  name: string;
  username: string;
  email: string;
  address: object;
  phone: string;
  website: string;
  company: object;
}
const UserList = () => {
  const [users, setUsers] = useState<UsersData[]>([]);
const fetchUsersList=async()=>{
    const response= await fetch('https://jsonplaceholder.typicode.com/users')   
    const data=await response.json()
    setUsers(data)
}
useEffect(()=>{
    fetchUsersList()
},[])

  return (
    <>
    <Flex flexDir={'column'} gap={'10px'}>
        {users.map((user)=>(
            <Flex key={user.id} border={'1px solid black'} p={'10px'} borderRadius={'10px'} justifyContent={'space-between'}>
                <Text fontSize={'20px'} fontWeight={'bold'}>{user.name}</Text>
                <Text fontSize={'16px'}>{user.email}</Text>
                <Text fontSize={'16px'}>{user.phone}</Text>  
                <Text fontSize={'16px'}>{user.website}</Text>
            </Flex>
        ))}
    </Flex>

    </>
  );
};

export default UserList;
