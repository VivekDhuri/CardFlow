import { api } from '../../../app/services/api';
import { Bill, CreditCard } from '../types';

export const cardsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getCards: builder.query<CreditCard[], void>({
            query: () => ({ method: 'getCards' }),
            providesTags: ['Card'],
        }),
        addCard: builder.mutation<CreditCard, Omit<CreditCard, 'id' | 'createdAt'>>({
            query: (card) => ({ method: 'addCard', args: [card] }),
            invalidatesTags: ['Card'],
        }),
        getBills: builder.query<Bill[], void>({
            query: () => ({ method: 'getBills' }),
            providesTags: ['Bill'],
        }),
        addBill: builder.mutation<Bill, Omit<Bill, 'id' | 'status'>>({
            query: (bill) => ({ method: 'addBill', args: [bill] }),
            invalidatesTags: ['Bill'],
        }),
    }),
});

export const { useGetCardsQuery, useAddCardMutation, useGetBillsQuery, useAddBillMutation } = cardsApi;
