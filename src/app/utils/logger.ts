export const logger = {
    log: (...args: any[]) => {
        if (__DEV__) {
            console.log('[CardFlow]', ...args);
        }
    },
    error: (...args: any[]) => {
        if (__DEV__) {
            console.error('[CardFlow Error]', ...args);
        }
    },
    warn: (...args: any[]) => {
        if (__DEV__) {
            console.warn('[CardFlow Warn]', ...args);
        }
    }
};
