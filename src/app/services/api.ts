import { createApi, BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { mockServer } from './mockServer';

type MockMethod = keyof typeof mockServer;

const customBaseQuery: BaseQueryFn<
    { method: string; args?: any[] },
    unknown,
    { message: string }
> = async ({ method, args = [] }) => {
    try {
        const fn = (mockServer as any)[method];
        if (!fn) {
            return { error: { message: `Method ${method} not implemented` } };
        }
        const data = await fn.apply(mockServer, args);
        return { data };
    } catch (error: any) {
        return { error: { message: error.message || 'Unknown Error' } };
    }
};

export const api = createApi({
    reducerPath: 'api',
    baseQuery: customBaseQuery,
    tagTypes: ['User', 'Card', 'Bill', 'Transaction'],
    endpoints: () => ({}),
});
