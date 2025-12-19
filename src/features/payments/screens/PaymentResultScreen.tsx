import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { Button } from '../../../components/Button';
import { colors } from '../../../app/theme/colors';
import { typography } from '../../../app/theme/typography';
import { spacing } from '../../../app/theme/spacing';
import { formatCurrency } from '../../../app/utils/currency';

export const PaymentResultScreen = () => {
    const route = useRoute<RouteProp<{ params: { status: string; amount: number } }, 'params'>>();
    const navigation = useNavigation();
    const { status, amount } = route.params;
    const isSuccess = status === 'SUCCESS';

    return (
        <View style={styles.container}>
            <Text style={[typography.h1, { color: isSuccess ? colors.success : colors.error, marginBottom: spacing.m }]}>
                {isSuccess ? 'Payment Successful!' : 'Payment Failed'}
            </Text>

            <Text style={[typography.h2, { marginBottom: spacing.xl }]}>
                {formatCurrency(amount)}
            </Text>

            <Text style={[typography.body, { textAlign: 'center', marginBottom: spacing.xxl }]}>
                {isSuccess
                    ? "Your payment has been processed securely. You've earned reward points!"
                    : "Something went wrong. Please try again."}
            </Text>

            <Button
                title={isSuccess ? "Done" : "Try Again"}
                onPress={() => navigation.goBack()}
                style={{ width: '100%' }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: spacing.l, justifyContent: 'center', alignItems: 'center' }
});
