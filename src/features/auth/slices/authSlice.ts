import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { tokenStorage } from '@/config/http/tokenStorage';
import type { RootState } from '@/config/store/store';
import type { AuthUser } from '../domain/types/types';

interface AuthState {
    user: AuthUser | null;
}

const initialState: AuthState = {
    user: tokenStorage.getToken() ? tokenStorage.getUser() : null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<AuthUser>) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.user !== null;
