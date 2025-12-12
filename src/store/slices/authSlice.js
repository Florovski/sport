import { createSlice } from "@reduxjs/toolkit";

const loadUserFromStorage = () => {
  try {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      const isAdmin =
        user.email === "admin@club.ru" &&
        user.phone === "88005553535" &&
        user.password === "admin123";

      return {
        user,
        isAuthenticated: true,
        isAdmin,
        error: null,
      };
    }
  } catch (error) {
    console.error("Ошибка загрузки пользователя:", error);
  }

  return {
    user: null,
    isAuthenticated: false,
    isAdmin: false,
    error: null,
  };
};

const initialState = loadUserFromStorage();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isAdmin =
        action.payload.email === "admin@club.ru" &&
        action.payload.phone === "88005553535" &&
        action.payload.password === "admin123";
      state.error = null;

      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      state.error = null;

      localStorage.removeItem("user");
    },
    setAuthError: (state, action) => {
      state.error = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const { loginSuccess, logout, setAuthError, clearAuthError } =
  authSlice.actions;

export default authSlice.reducer;
