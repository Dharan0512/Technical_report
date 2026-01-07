import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import serverHost from '../../context/globalContext/appContext';
import { login } from '../../api/login';
import { RemoveUserFromLocalStorage } from '../../utils';
const axiosInstance = serverHost
// Async thunk for login user
/*
@params1 - action type
@params2 - async fucntion which returns promises

*/
export const loginUser = createAsyncThunk(
  'login/loginUser',
  async (user, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(login.loginUrl(), {
        username: user.username,
        Password: user.password,
      });
      if (response.status === 200) {
        return response.data.user;
      } else {
        return rejectWithValue('Login failed');
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || ['Network error']);
    }
  }
);


const initialState = {
  user: null,
  error: null,
    refresh: false,
    isLoading: false,
    showAlert: false,
    alertText: "",
    alertType: "",
    username: "",
    password: "",
    isLogedIn: false,
    userId: 0,
    permissions: [],
    roles:[],
    userDetails: {},
    loggedInTime: "",
};

// slice in redux means grouped with states,reducers,action for the spcific feature of app
const loginSlice = createSlice({
  // name for the slice
  name: 'login',
  // init initalState
  initialState,
  // define reducer: it will define how to update the state stroed in our store
  reducers: {
    // state: current state of the todo list
    // action: is an object that contains information about what needs to be done with the state,
    handleChange(state, action) {
      const { name, value } = action.payload;
      state[name] = value;
    },
    logoutUser(state) {
      state.user = null;
      state.username = '';
      state.password = '';
      state.isLoading = false;
      state.error = null;
      state.userDetails = {};
      state.permissions = [];
      state.roles = [];
      state.isLogedIn = false;
      state.loggedInTime = "";
      RemoveUserFromLocalStorage();
    },
    clearError(state) {
      state.error = null;
    },
    resetLoginState(state) {
      state.showAlert = false;
      state.alertType = "";
      state.isLoading = false;

    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
    builder.addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.userId= action.payload.id;
        state.permissions = action.payload?.permissions;
        state.roles = action.payload?.roles;
        state.userDetails = action.payload
        state.isLogedIn= true;
        state.showAlert= true;
        state.isLoading = false;
        state.loggedInTime = new Date().toISOString();
        state.alertType = "success";
      })
    builder.addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.alertText = action.payload[0]
        state.showAlert = true
        state.alertType = "warning"
      });
  },
});

export const { handleChange, logoutUser, clearError, resetLoginState } = loginSlice.actions;

export default loginSlice.reducer;
