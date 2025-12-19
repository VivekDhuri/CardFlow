import { api } from '../../../app/services/api';
import { Transaction } from '../types';

export const paymentsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        payBill: builder.mutation<Transaction, { billId: string; amount: number }>({
            query: ({ billId, amount }) => ({ method: 'payBill', args: [billId, amount] }),
            invalidatesTags: ['Bill', 'Transaction', 'User'],
        }),
        getTransactions: builder.query<Transaction[], void>({
            query: () => ({ method: 'getTransactions' }),
            providesTags: ['Transaction'],
        }),
    }),
});

export const { usePayBillMutation, useGetTransactionsQuery } = paymentsApi;
