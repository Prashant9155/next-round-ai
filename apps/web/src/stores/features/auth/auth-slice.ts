import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type User = {
  name: string;
  email: string;
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
};

const getInitialAuthState = (): AuthState => {
  if (typeof window === "undefined") {
    return {
      user: null,
      isAuthenticated: false,
      loading: false,
    };
  }

  const storedUser = localStorage.getItem("user");

  if (storedUser) {
    return {
      user: JSON.parse(storedUser),
      isAuthenticated: true,
      loading: false,
    };
  }

  return {
    user: null,
    isAuthenticated: false,
    loading: false,
  };
};

const initialState = getInitialAuthState();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;

      state.isAuthenticated = true;

      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem("user");
      localStorage.removeItem("feedback");
      localStorage.removeItem("history");
    },
  },
});

export const { login, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;
