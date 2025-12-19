import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CreditCard } from '../features/cards/types';
import { colors } from '../app/theme/colors';
import { spacing } from '../app/theme/spacing';
import { typography } from '../app/theme/typography';

export const CardItem = ({ card }: { card: CreditCard }) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={typography.h3}>{card.nickname || card.bankName}</Text>
                <Text style={typography.body}>{card.bankName}</Text>
            </View>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Ending in {card.last4}</Text>
            <View style={styles.footer}>
                <Text style={typography.caption}>Due Day: {card.dueDay}</Text>
                <Text style={typography.caption}>Stmt Day: {card.statementDay}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: spacing.m,
        backgroundColor: colors.surface,
        borderRadius: 12,
        marginBottom: spacing.m,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.s
    }
});
