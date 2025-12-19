import { combineReducers } from '@reduxjs/toolkit';
import { api } from '../services/api';
import authReducer from '../../features/auth/slice';
import cardsReducer from '../../features/cards/slice';
import paymentsReducer from '../../features/payments/slice';

export const rootReducer = combineReducers({
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    cards: cardsReducer,
    payments: paymentsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
