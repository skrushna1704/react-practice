import { createSlice } from '@reduxjs/toolkit'

export const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartCount: 0,
        products: [] as Array<{ id: number; name: string; price: number; quantity: number }>,
    },
    reducers: {
        addProduct: (state:any, action:any) => {
            const incoming = action.payload
            const existing = state.products.find((p:any) => p.id === incoming.id)
            if (existing) {
                existing.quantity += incoming.quantity ?? 1
            } else {
                state.products.push({ ...incoming, quantity: incoming.quantity ?? 1 })
            }
            state.cartCount = state.products.reduce((sum:number, p:any) => sum + p.quantity, 0)
        },
        incrementQuantity: (state:any, action:any) => {
            const item = state.products.find((p:any) => p.id === action.payload.id)
            if (item) item.quantity += 1
            state.cartCount = state.products.reduce((sum:number, p:any) => sum + p.quantity, 0)
        },
        decrementQuantity: (state:any, action:any) => {
            const item = state.products.find((p:any) => p.id === action.payload.id)
            if (item) {
                item.quantity -= 1
                if (item.quantity <= 0) {
                    state.products = state.products.filter((p:any) => p.id !== action.payload.id)
                }
            }
            state.cartCount = state.products.reduce((sum:number, p:any) => sum + p.quantity, 0)
        },
        removeProduct: (state:any, action:any) => {
            state.products = state.products.filter((product:any) => product.id !== action.payload.id)
            state.cartCount = state.products.reduce((sum:number, p:any) => sum + p.quantity, 0)
        },
        clearCart: (state:any) => {
            state.products = []
            state.cartCount = 0
        },
    },
})
export const { addProduct, removeProduct, clearCart, incrementQuantity, decrementQuantity } = cartSlice.actions
export default cartSlice.reducer