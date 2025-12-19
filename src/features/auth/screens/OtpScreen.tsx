import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from '../../../components/TextField';
import { Button } from '../../../components/Button';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useLoginMutation } from '../api';

const otpSchema = z.object({
    otp: z.string().length(6, 'OTP must be 6 digits'),
});

type OtpFormData = z.infer<typeof otpSchema>;

export const OtpScreen = () => {
    const route = useRoute<RouteProp<{ params: { mobile: string } }, 'params'>>();
    const mobile = route.params?.mobile || '';

    const [login, { isLoading }] = useLoginMutation();

    const { control, handleSubmit, formState: { errors } } = useForm<OtpFormData>({
        resolver: zodResolver(otpSchema),
        defaultValues: { otp: '123456' }
    });

    const onSubmit = async (data: OtpFormData) => {
        try {
            if (!mobile) {
                Alert.alert("Error", "Mobile number missing");
                return;
            }
            await login({ mobile, otp: data.otp }).unwrap();
        } catch (err: any) {
            console.log('Login error', err);
            Alert.alert('Login Failed', err.data?.message || err.message || 'Unknown Error');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.h2, styles.title]}>Enter OTP</Text>
            <Text style={[typography.body, styles.subtitle]}>Sent to {mobile}</Text>

            <Controller
                control={control}
                name="otp"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label="OTP"
                        placeholder="123456"
                        keyboardType="number-pad"
                        maxLength={6}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        error={errors.otp?.message}
                    />
                )}
            />

            <Button title="Verify & Login" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.button} />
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
