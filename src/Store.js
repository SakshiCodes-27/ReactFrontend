import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Coupons } from "./Coupons";

// ---------------------- ORDERS ----------------------

// Place Order
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData, thunkAPI) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/product/order",
        orderData
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.rnnesponse?.data?.message || "Failed to place order");
    }
  }
);

// Get All Orders
export const getAllOrders = createAsyncThunk(
  "orders/getAllOrders",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/product/order");
      return res.data; // backend returns { message, data }
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to fetch orders");
    }
  }
);

// ✅ Delete All Orders
export const deleteAllOrders = createAsyncThunk(
  "orders/deleteAllOrders",
  async (_, thunkAPI) => {
    try {
      const res = await axios.delete("http://localhost:5000/api/v1/product/order/deleteall");
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to delete all orders");
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
        if (action.payload.order) {
          state.orders.push(action.payload.order);
        }
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.loading = false;
         // ✅ FIX ADDED (backend returns array)
        if (Array.isArray(action.payload)) {
          state.orders = action.payload;
          return;
        }

        state.orders = action.payload.data; // ✅ fix: use .data from backend
      })
      .addCase(getAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteAllOrders.fulfilled, (state) => {
        state.orders = []; // clear all orders
        state.successMessage = "All orders deleted successfully";
      })
      .addCase(deleteAllOrders.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

// ---------------------- PRODUCTS ----------------------

// Veg Products
export const fetchVegProducts = createAsyncThunk(
  "veg/fetchVegProducts",
  async () => {
    const res = await axios.get("http://localhost:5000/api/v1/product/getveg");
    return res.data; // ✅ fix: backend returns array
  }
);

// Non-Veg Products
export const fetchNonVegProducts = createAsyncThunk(
  "nonveg/fetchNonVegProducts",
  async () => {
    const res = await axios.get("http://localhost:5000/api/v1/product/getnonveg");
    return res.data; // ✅ fix
  }
);

// Snack Products
export const fetchSnackProducts = createAsyncThunk(
  "snack/fetchSnackProducts",
  async () => {
    const res = await axios.get("http://localhost:5000/api/v1/product/getsnack");
    return res.data; // ✅ fix
  }
);

// Beverage Products
export const fetchBeverageProducts = createAsyncThunk(
  "beverage/fetchBeverageProducts",
  async () => {
    const res = await axios.get("http://localhost:5000/api/v1/product/getbeverage");
    return res.data; // ✅ fix
  }
);

// ---------------------- SLICES ----------------------

// ===============VEG SLICE=============
const vegSlice = createSlice({
  name: "veg",
  initialState: { vegItems: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVegProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchVegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.vegItems = action.payload;
      })
      .addCase(fetchVegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

//=====NONVEG SLICE========

const nonVegSlice = createSlice({
  name: "nonveg",
  initialState: { nonVegItems: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNonVegProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchNonVegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.nonVegItems = action.payload;
      })
      .addCase(fetchNonVegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// =========SNACK SLICE=========

const snackSlice = createSlice({
  name: "snack",
  initialState: { snackItems: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSnackProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchSnackProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.snackItems = action.payload;
      })
      .addCase(fetchSnackProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// Beverage slice
const beverageSlice = createSlice({
  name: "beverage",
  initialState: { beverageItems: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBeverageProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchBeverageProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.beverageItems = action.payload;
      })
      .addCase(fetchBeverageProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// ---------------------- COUPON SLICE ----------------------
const couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: "",
    quickDiscount: 0,
    couponDiscount: 0,
    applied: false,
    message: ""
  },
  reducers: {
    applyCoupon: (state, action) => {
      const code = action.payload.toUpperCase();
      if (Coupons[code]) {
        state.code = code;
        state.couponDiscount = Coupons[code];
        state.applied = true;
        state.message = `Coupon "${code}" applied! You got ${Coupons[code]}% OFF`;
      } else {
        state.code = "";
        state.couponDiscount = 0;
        state.applied = false;
        state.message = "Invalid coupon code!";
      }
    },
    quickDiscount: (state, action) => {
      state.quickDiscount = action.payload;
      state.message = "";
      state.applied = false;
    },
  },
});

export const { applyCoupon, quickDiscount } = couponSlice.actions;

// ---------------------- REGISTRATION & LOGIN ----------------------

// Register
export const registerUser = createAsyncThunk(
  "register/registerUser",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/product/register",
        formData
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Registration failed");
    }
  }
);

const regSlice = createSlice({
  name: "register",
  initialState: { user: null, loading: false, error: null, successMessage: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user || null;
        localStorage.setItem("token", action.payload.token);
        state.successMessage = action.payload.message;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Login
export const loginUser = createAsyncThunk(
  "login/loginUser",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/product/login",
        formData
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

const loginSlice = createSlice({
  name: "login",
  initialState: { user: null, loading: false, error: null, successMessage: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user || null;
        localStorage.setItem("token", action.payload.token);
        state.successMessage = action.payload.message || "Login successful";
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = loginSlice.actions;

// ---------------------- CART SLICE ----------------------
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.name === item.name);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, id: item.name, quantity: 1 });
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      if (item.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.quantity -= 1;
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    }
  }
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart } = cartSlice.actions;

// ---------------------- STORE ----------------------
export default configureStore({
  reducer: {
    cart: cartSlice.reducer,
    coupon: couponSlice.reducer,
    veg: vegSlice.reducer,
    nonveg: nonVegSlice.reducer,
    snack: snackSlice.reducer,
    beverage: beverageSlice.reducer,
    orders: ordersSlice.reducer,
    register: regSlice.reducer,
    login: loginSlice.reducer,
  },
});

