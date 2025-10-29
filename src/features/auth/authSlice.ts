import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    userId : string | null;
    isAuthenticated : boolean;
    token : string | null
}

const initialState : AuthState = {
    userId : null,
    isAuthenticated : false,
    token : null,
}

export const authSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {
        loginSuccess(state, action : PayloadAction<{userId : string; token : string}>){
            state.userId = action.payload.userId;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },
        logout(state){
            state.userId = null;
            state.token = null;
            state.isAuthenticated = false;
        }
    }
});

export const {loginSuccess, logout} = authSlice.actions;
export default authSlice.reducer;