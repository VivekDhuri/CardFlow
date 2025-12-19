import { api } from '../../../app/services/api';
import { User } from '../types';

export const authApi = api.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<{ user: User; token: string }, { mobile: string; otp: string }>({
            query: ({ mobile, otp }) => ({ method: 'login', args: [mobile, otp] }),
        }),
        updateProfile: builder.mutation<User, Partial<User>>({
            query: (updates) => ({ method: 'updateUser', args: [updates] }),
            invalidatesTags: ['User'],
        }),
    }),
});

export const { useLoginMutation, useUpdateProfileMutation } = authApi;
