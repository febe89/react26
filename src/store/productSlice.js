import api from '../api/api'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (_, thunkAPI) => {
  try {
    const response = await api.get('/public/products')
    return response.data.content
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message)
  }
})
const initialState = {
  products: []
}
const productSlice = createSlice({
  initialState,
  name: 'products',
  reducers: {
    addProduct: (state, action) => {
      state = state.products.push(action.payload)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.products = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  }
})
export const { addProduct } = productSlice.actions
export default productSlice.reducer
