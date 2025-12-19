import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useGetBillsQuery, useGetCardsQuery } from '../../cards/api/endpoints';
import { useGetTransactionsQuery, usePayBillMutation } from '../api/endpoints';
import { Loading } from '../../../components/Loading';
import { EmptyState } from '../../../components/EmptyState';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { formatCurrency } from '../../../app/utils/currency';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const PaymentsScreen = () => {
    const { data: bills, isLoading: billsLoading } = useGetBillsQuery();
    const { data: cards } = useGetCardsQuery();
    const { data: transactions, isLoading: txLoading } = useGetTransactionsQuery();
    const [payBill] = usePayBillMutation();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    if (billsLoading || txLoading) return <Loading />;

    const unpaidBills = bills?.filter(b => b.status !== 'PAID') || [];
    const sortedTransactions = [...(transactions || [])].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const handlePay = async (billId: string, amount: number) => {
        try {
            const result = await payBill({ billId, amount }).unwrap();
            navigation.navigate('PaymentResult', { status: result.status, amount });
        } catch (err: any) {
            navigation.navigate('PaymentResult', { status: 'FAILED', amount });
        }
    };

    const renderBill = ({ item }: { item: any }) => {
        const card = cards?.find(c => c.id === item.cardId);
        return (
            <View style={styles.billItem}>
                <View>
                    <Text style={typography.h3}>{card?.bankName}</Text>
                    <Text style={typography.caption}>Due: {formatCurrency(item.totalDue)}</Text>
                </View>
                <TouchableOpacity
                    style={styles.payButton}
                    onPress={() => handlePay(item.id, item.totalDue)}
                >
                    <Text style={[typography.button, { color: colors.white }]}>Pay Now</Text>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.section}>
                <Text style={typography.h2}>Due Payments</Text>
                <FlatList
                    data={unpaidBills}
                    renderItem={renderBill}
                    keyExtractor={item => item.id}
                    ListEmptyComponent={<Text style={{ padding: spacing.m, color: colors.textSecondary }}>No pending bills</Text>}
                />
            </View>

            <View style={[styles.section, { flex: 1 }]}>
                <Text style={typography.h2}>History</Text>
                <FlatList
                    data={sortedTransactions}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.txItem}>
                            <Text>{formatCurrency(item.amount)}</Text>
                            <Text style={{ color: item.status === 'SUCCESS' ? colors.success : colors.error }}>{item.status}</Text>
                        </View>
                    )}
                    ListEmptyComponent={<EmptyState message="No transactions yet" />}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: spacing.m },
    section: { marginBottom: spacing.l },
    billItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.m, backgroundColor: colors.white, borderRadius: 8, marginBottom: spacing.s },
    payButton: { backgroundColor: colors.primary, paddingVertical: spacing.s, paddingHorizontal: spacing.m, borderRadius: 8 },
    txItem: { flexDirection: 'row', justifyContent: 'space-between', padding: spacing.s, borderBottomWidth: 1, borderBottomColor: colors.border }
});
