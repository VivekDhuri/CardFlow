import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useGetCardsQuery, useGetBillsQuery } from '../api/endpoints';
import { CardItem } from '../../../components/CardItem';
import { Loading } from '../../../components/Loading';
import { EmptyState } from '../../../components/EmptyState';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const HomeScreen = () => {
    const { data: cards, isLoading: cardsLoading } = useGetCardsQuery();
    const { data: bills } = useGetBillsQuery();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    if (cardsLoading) return <Loading />;

    const renderItem = ({ item }: { item: any }) => {
        // Find bills for this card
        const cardBills = bills?.filter(b => b.cardId === item.id) || [];
        const latestBill = cardBills.length > 0 ? cardBills[cardBills.length - 1] : null;

        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate('AddBill', { cardId: item.id })}
            >
                <CardItem card={item} />
                {latestBill && (
                    <View style={{ marginTop: -spacing.s, marginLeft: spacing.m, marginBottom: spacing.m }}>
                        <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                            Latest Bill: {latestBill.status} - Due {latestBill.dueDate.split('T')[0]}
                        </Text>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={typography.h2}>My Cards</Text>
                <TouchableOpacity onPress={() => navigation.navigate('AddCard')}>
                    <Text style={[typography.button, { color: colors.primary }]}>+ Add Card</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={cards}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<EmptyState message="No cards added yet. Add a card to get started." />}
                contentContainerStyle={{ padding: spacing.m }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.m, backgroundColor: colors.white }
});
