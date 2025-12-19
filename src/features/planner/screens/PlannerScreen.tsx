import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useGetBillsQuery, useGetCardsQuery } from '../../cards/api/endpoints';
import { useAppSelector } from '../../../app/store';
import { generatePlan, PlanRecommendation } from '../logic/planEngine';
import { Loading } from '../../../components/Loading';
import { EmptyState } from '../../../components/EmptyState';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { formatCurrency } from '../../../app/utils/currency';
import { formatDate } from '../../../app/utils/date';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const PlannerScreen = () => {
    const { user } = useAppSelector(state => state.auth);
    const { data: bills, isLoading: billsLoading } = useGetBillsQuery();
    const { data: cards } = useGetCardsQuery();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    if (billsLoading || !user) return <Loading />;

    const unpaidBills = bills?.filter(b => b.status !== 'PAID') || [];

    // Generate plans
    const plans = unpaidBills.map(bill => {
        const card = cards?.find(c => c.id === bill.cardId);
        const plan = generatePlan(bill, user);
        return { bill, card, plan };
    });

    const renderItem = ({ item }: { item: { bill: any, card: any, plan: PlanRecommendation } }) => {
        return (
            <View style={styles.card}>
                <Text style={typography.h3}>{item.card?.bankName || 'Unknown Card'}</Text>
                <Text style={typography.caption}>Due: {formatDate(item.bill.dueDate)} • {formatCurrency(item.bill.totalDue)}</Text>

                <View style={styles.recommendationBox}>
                    <Text style={[typography.label, { color: colors.primary }]}>Recommendation</Text>
                    <Text style={typography.body}>{item.plan.summary}</Text>

                    {item.plan.actions.map((action, idx) => (
                        <View key={idx} style={styles.actionRow}>
                            <Text style={{ flex: 1 }}>{formatDate(action.date)}</Text>
                            <Text style={{ fontWeight: 'bold' }}>{formatCurrency(action.amount)}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.payButton}
                    onPress={() => navigation.navigate('Payments')}
                >
                    <Text style={[typography.button, { color: colors.white }]}>Go to Payments</Text>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.h2, styles.header]}>Payment Planner</Text>
            <FlatList
                data={plans}
                renderItem={renderItem}
                keyExtractor={item => item.bill.id}
                ListEmptyComponent={<EmptyState message="No unpaid bills to plan for!" />}
                contentContainerStyle={{ padding: spacing.m }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { padding: spacing.m, backgroundColor: colors.white },
    card: { backgroundColor: colors.white, padding: spacing.m, borderRadius: 12, marginBottom: spacing.m },
    recommendationBox: { backgroundColor: colors.surface, padding: spacing.m, borderRadius: 8, marginTop: spacing.s },
    actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
    payButton: { backgroundColor: colors.primary, padding: spacing.s, borderRadius: 8, marginTop: spacing.m, alignItems: 'center' }
});
