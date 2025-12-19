import authReducer, { logout, setCredentials } from '../features/auth/slice';

describe('auth reducer', () => {
    const initialState = { user: null, token: null, isAuthenticated: false };

    it('should handle initial state', () => {
        expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle setCredentials', () => {
        const user = { id: '1', mobile: '123', createdAt: '', points: 0, salaryDate: 1 };
        const actual = authReducer(initialState, setCredentials({ user, token: 'token' }));
        expect(actual.isAuthenticated).toEqual(true);
        expect(actual.user).toEqual(user);
    });

    it('should handle logout', () => {
        const loggedInState = {
            user: { id: '1', mobile: '123', createdAt: '', points: 0, salaryDate: 1 },
            token: 'token',
            isAuthenticated: true
        };
        const actual = authReducer(loggedInState, logout());
        expect(actual.isAuthenticated).toEqual(false);
        expect(actual.user).toBeNull();
    });
});
