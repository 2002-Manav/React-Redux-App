import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const STORAGE_KEY = 'localProducts';

const getLocalProducts = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    return [];
  }
};

// Save Products to localStorage
const saveLocalProducts = (products) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

// Fetch Products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/products');
      const apiProducts = response.data.products;
      const localProducts = getLocalProducts();
      const mergedProducts = [...apiProducts, ...localProducts];
      return mergedProducts;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Create/Add Product
export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (productData, { rejectWithValue, getState }) => {
    try {
      // Save to localStorage
      const localProducts = getLocalProducts();
      localProducts.push(productData);
      saveLocalProducts(localProducts);
      
      return productData;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Update Product
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }, { rejectWithValue, getState }) => {
    try {
      const localProducts = getLocalProducts();
      const localIndex = localProducts.findIndex(p => p.id === id);
      
      if (localIndex !== -1) {
        localProducts[localIndex] = { ...localProducts[localIndex], ...data };
        saveLocalProducts(localProducts);
        return { id, ...localProducts[localIndex] };
      } else {
        const response = await api.put(`/products/${id}`, data);
        return response.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

// Delete Product
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      const localProducts = getLocalProducts();
      const localIndex = localProducts.findIndex(p => p.id === id);
      
      if (localIndex !== -1) {
        // Remove from localStorage
        localProducts.splice(localIndex, 1);
        saveLocalProducts(localProducts);
        return { id };
      } else {
        const response = await api.delete(`/products/${id}`);
        return { id };
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })
      // Add
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload); // Add to end
      })
      // Update
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload.id);
      });
  },
});

export default productsSlice.reducer;
