import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { AddCardScreen } from '../../features/cards/screens/AddCardScreen';
import { AddBillScreen } from '../../features/cards/screens/AddBillScreen';
import { PaymentResultScreen } from '../../features/payments/screens/PaymentResultScreen';
import { SettingsScreen } from '../../features/profile/screens/SettingsScreen';
import { useAppSelector } from '../store';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
    const { isAuthenticated } = useAppSelector(state => state.auth);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {isAuthenticated ? (
                    <Stack.Group>
                        <Stack.Screen name="MainTabs" component={MainTabs} />
                        <Stack.Screen name="AddCard" component={AddCardScreen} options={{ presentation: 'modal', headerShown: true, title: 'Add Card' }} />
                        <Stack.Screen name="AddBill" component={AddBillScreen} options={{ presentation: 'modal', headerShown: true, title: 'Add Bill' }} />
                        <Stack.Screen name="PaymentResult" component={PaymentResultScreen} options={{ presentation: 'modal' }} />
                        <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: true }} />
                    </Stack.Group>
                ) : (
                    <Stack.Screen name="Auth" component={AuthStack} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};
