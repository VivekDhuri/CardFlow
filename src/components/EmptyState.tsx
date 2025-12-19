import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '../app/theme/typography';
import { colors } from '../app/theme/colors';
import { spacing } from '../app/theme/spacing';

export const EmptyState = ({ message }: { message: string }) => (
    <View style={styles.container}>
        <Text style={[typography.body, styles.text]}>{message}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        padding: spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: colors.textSecondary,
        textAlign: 'center',
    },
});
