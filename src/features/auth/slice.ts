import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from './types';
import { authApi } from './api';
import { storage } from '../../app/storage/mmkv';
import { StorageKeys } from '../../app/storage/keys';

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            storage.delete(StorageKeys.USER_SESSION);
        },
        setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            storage.set(StorageKeys.USER_SESSION, JSON.stringify(action.payload));
        },
        loadSession: (state) => {
            const session = storage.getString(StorageKeys.USER_SESSION);
            if (session) {
                const { user, token } = JSON.parse(session);
                state.user = user;
                state.token = token;
                state.isAuthenticated = true;
            }
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
            state.user = payload.user;
            state.token = payload.token;
            state.isAuthenticated = true;
            storage.set(StorageKeys.USER_SESSION, JSON.stringify(payload));
        });
        builder.addMatcher(authApi.endpoints.updateProfile.matchFulfilled, (state, { payload }) => {
            state.user = payload;
            // Update stored session too? Yes.
            if (state.token) {
                storage.set(StorageKeys.USER_SESSION, JSON.stringify({ user: payload, token: state.token }));
            }
        });
    },
});

export const { logout, setCredentials, loadSession } = authSlice.actions;
export default authSlice.reducer;
