import React from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../app/theme/colors';
import { typography } from '../app/theme/typography';
import { spacing } from '../app/theme/spacing';
import { Control, Controller } from 'react-hook-form';

interface TextFieldProps extends TextInputProps {
    label: string;
    error?: string;
    control?: Control<any>;
    name?: string;
}

export const TextField = ({ label, error, style, ...props }: TextFieldProps) => {
    return (
        <View style={styles.container}>
            <Text style={[typography.label, styles.label]}>{label}</Text>
            <TextInput
                style={[styles.input, error ? styles.inputError : null, style]}
                placeholderTextColor={colors.textSecondary}
                {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.m,
    },
    label: {
        marginBottom: spacing.s,
        color: colors.text,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: spacing.m,
        color: colors.text,
        fontSize: 16,
        backgroundColor: colors.surface,
    },
    inputError: {
        borderColor: colors.error,
    },
    errorText: {
        color: colors.error,
        fontSize: 12,
        marginTop: 4,
    },
});
