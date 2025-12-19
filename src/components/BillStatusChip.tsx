import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../app/theme/colors';
import { BillStatus } from '../features/cards/types';

export const BillStatusChip = ({ status }: { status: BillStatus }) => {
    const getColor = () => {
        switch (status) {
            case 'PAID': return colors.success;
            case 'OVERDUE': return colors.error;
            default: return colors.warning;
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: getColor() }]}>
            <Text style={styles.text}>{status}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    text: {
        color: colors.white,
        fontSize: 10,
        fontWeight: '700',
    },
});
