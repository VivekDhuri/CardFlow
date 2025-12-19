import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from '../../../components/TextField';
import { Button } from '../../../components/Button';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { useAddCardMutation } from '../api/endpoints';

const cardSchema = z.object({
    bankName: z.string().min(2, 'Bank name is required'),
    last4: z.string().length(4, 'Must be 4 digits').regex(/^\d+$/, 'Numbers only'),
    nickname: z.string().optional(),
    statementDay: z.string().transform(Number).refine(n => n >= 1 && n <= 31, 'Day must be 1-31'),
    dueDay: z.string().transform(Number).refine(n => n >= 1 && n <= 31, 'Day must be 1-31'),
});

type CardFormData = z.infer<typeof cardSchema>;

export const AddCardScreen = () => {
    const navigation = useNavigation();
    const [addCard, { isLoading }] = useAddCardMutation();

    const { control, handleSubmit, formState: { errors } } = useForm<CardFormData>({
        resolver: zodResolver(cardSchema),
    });

    const onSubmit = async (data: CardFormData) => {
        try {
            await addCard({
                bankName: data.bankName,
                last4: data.last4,
                nickname: data.nickname || '',
                statementDay: data.statementDay,
                dueDay: data.dueDay,
            }).unwrap();
            navigation.goBack();
        } catch (err) {
            Alert.alert('Error', 'Failed to add card');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.h2, styles.title]}>Add New Card</Text>

            <ScrollView contentContainerStyle={styles.form}>
                <Controller
                    control={control}
                    name="bankName"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Bank Name" placeholder="HDFC, SBI, etc." onBlur={onBlur} onChangeText={onChange} value={value} error={errors.bankName?.message} />
                    )}
                />
                <Controller
                    control={control}
                    name="last4"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Last 4 Digits" placeholder="1234" maxLength={4} keyboardType="number-pad" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.last4?.message} />
                    )}
                />
                <Controller
                    control={control}
                    name="nickname"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Nickname (Optional)" placeholder="My Travel Card" onBlur={onBlur} onChangeText={onChange} value={value || ''} error={errors.nickname?.message} />
                    )}
                />
                <View style={styles.row}>
                    <View style={{ flex: 1, marginRight: spacing.s }}>
                        <Controller
                            control={control}
                            name="statementDay"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField label="Statement Day" placeholder="1-31" keyboardType="number-pad" onBlur={onBlur} onChangeText={onChange} value={value?.toString()} error={errors.statementDay?.message} />
                            )}
                        />
                    </View>
                    <View style={{ flex: 1, marginLeft: spacing.s }}>
                        <Controller
                            control={control}
                            name="dueDay"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextField label="Due Day" placeholder="1-31" keyboardType="number-pad" onBlur={onBlur} onChangeText={onChange} value={value?.toString()} error={errors.dueDay?.message} />
                            )}
                        />
                    </View>
                </View>

                <Button title="Save Card" onPress={handleSubmit(onSubmit)} loading={isLoading} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: spacing.m },
    title: { marginBottom: spacing.l, textAlign: 'center' },
    form: { paddingBottom: spacing.xl },
    row: { flexDirection: 'row' }
});
