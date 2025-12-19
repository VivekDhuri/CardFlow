import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from '../../../components/TextField';
import { Button } from '../../../components/Button';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const loginSchema = z.object({
    mobile: z.string().length(10, 'Mobile number must be 10 digits').regex(/^\d+$/, 'Must be numbers only'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        navigation.navigate('Otp', { mobile: data.mobile });
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.h1, styles.title]}>CardFlow</Text>
            <Text style={[typography.body, styles.subtitle]}>Bill Optimization Made Simple</Text>

            <Controller
                control={control}
                name="mobile"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label="Mobile Number"
                        placeholder="1234567890"
                        keyboardType="phone-pad"
                        maxLength={10}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        error={errors.mobile?.message}
                    />
                )}
            />

            <Button title="Get OTP" onPress={handleSubmit(onSubmit)} style={styles.button} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.l,
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
    title: {
        color: colors.primary,
        textAlign: 'center',
        marginBottom: spacing.xs,
    },
    subtitle: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginBottom: spacing.xl,
    },
    button: {
        marginTop: spacing.m,
    },
});
