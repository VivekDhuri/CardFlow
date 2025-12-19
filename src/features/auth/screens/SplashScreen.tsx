import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAppDispatch } from '../../../app/store';
import { loadSession } from '../slice';
import { colors } from '../../../app/theme/colors';

export const SplashScreen = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        // Simulate a brief delay for splash
        setTimeout(() => {
            dispatch(loadSession());
        }, 1000);
    }, [dispatch]);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
            <ActivityIndicator size="large" color={colors.white} />
        </View>
    );
};
