import { Box, Button, Text, Flex } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, incrementQuantity, removeProduct } from '@/redux/slices/cart-slice'

export const Cart = () => {
  const dispatch = useDispatch() as any
  const products = useSelector((state:any) => state.cart.products)
  const total = products.reduce((sum:number, p:any) => sum + p.price * p.quantity, 0)
  return (
    <Box>
      {products.map((product:any)=>(
        <Flex key={product.id} border={'1px solid black'} p={'10px'} borderRadius={'10px'} alignItems={'center'} gap={'10px'}>
          <Button onClick={() => dispatch((decrementQuantity as any)({ id: product.id }))}>-</Button>
          <Text flex={1}>{product.name}</Text>
          <Text>x {product.quantity}</Text>
          <Text>₹{product.price * product.quantity}</Text>
          <Button onClick={() => dispatch((incrementQuantity as any)({ id: product.id }))}>+</Button>
          <Button onClick={() => dispatch((removeProduct as any)({ id: product.id }))}>Remove</Button>
        </Flex>
      ))}
      <Text fontWeight={'bold'} mt={'10px'}>Total: ₹{total}</Text>
    </Box>
  )
}
