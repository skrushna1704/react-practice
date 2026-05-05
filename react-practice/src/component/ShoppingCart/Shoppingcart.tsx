import { addProduct } from "@/redux/slices/cart-slice";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { FaCartArrowDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
interface productData {
  id: number;
  name: string;
  price: number;
  quantity?: number;
}

const products: productData[] = [
  { id: 1, name: "Product 1", price: 100},
  { id: 2, name: "Product 2", price: 200},
  { id: 3, name: "Product 3", price: 300},
];

const Shoppingcart = () => {
    const dispatch = useDispatch()
    const cartCount = useSelector((state: any) => state.cart.cartCount)
    const navigate = useNavigate()
  return (
    <div>
        <Flex justifyContent={"end"} alignItems={"center"} gap={"10px"}>
            <Box border={"1px solid black"} p={"10px"} borderRadius={"50px"} onClick={()=>navigate('/cart') as any}>
            {cartCount}
            </Box >
            <FaCartArrowDown />
        </Flex>

      <Flex gap={"10px"} justifyContent={"center"} alignItems={"center"}>
        {products.map((product) => (
          <Box
            key={product.id}
            border={"1px solid black"}
            p={"10px"}
            borderRadius={"10px"}
          >
            <Text fontSize={"20px"} fontWeight={"bold"}>
              {product.name}
            </Text>
            <Text fontSize={"16px"}>{product.price}</Text>
            <Button onClick={()=>dispatch(addProduct({...product, quantity: 1} as any))}>Add to Cart</Button>
          </Box>
        ))}
      </Flex>
    </div>
  );
};

export default Shoppingcart;
