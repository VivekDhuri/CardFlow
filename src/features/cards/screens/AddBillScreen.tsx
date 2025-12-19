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
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useAddBillMutation, useGetCardsQuery } from '../api/endpoints';

const billSchema = z.object({
    totalDue: z.string().transform(Number).refine(n => n > 0, 'Amount must be valid'),
    minimumDue: z.string().transform(Number).refine(n => n >= 0, 'Amount must be valid'),
    dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format YYYY-MM-DD'),
    statementDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format YYYY-MM-DD'),
});

type BillFormData = z.infer<typeof billSchema>;

export const AddBillScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<{ params: { cardId: string } }, 'params'>>();
    const cardId = route.params?.cardId;

    // We need cardId. If not passed, we should let user select card. MVP: assume cardId passed from list.
    const { data: cards } = useGetCardsQuery();
    const card = cards?.find(c => c.id === cardId);

    const [addBill, { isLoading }] = useAddBillMutation();

    const { control, handleSubmit, formState: { errors } } = useForm<BillFormData>({
        resolver: zodResolver(billSchema),
        defaultValues: {
            statementDate: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 20 * 86400000).toISOString().split('T')[0] // approx 20 days later
        }
    });

    const onSubmit = async (data: BillFormData) => {
        if (!cardId) {
            Alert.alert("Error", "No card selected");
            return;
        }
        try {
            await addBill({
                cardId,
                totalDue: data.totalDue,
                minimumDue: data.minimumDue,
                dueDate: data.dueDate,
                statementDate: data.statementDate
            }).unwrap();
            navigation.goBack();
        } catch (err) {
            Alert.alert("Error", "Failed to add bill");
        }
    };

    if (!card) return <View style={styles.container}><Text>Card not found</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={[typography.h2, styles.title]}>Add Bill for {card.bankName}</Text>
            <ScrollView>
                <Controller
                    control={control}
                    name="totalDue"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Total Due" placeholder="10000" keyboardType="numeric" onBlur={onBlur} onChangeText={onChange} value={value?.toString()} error={errors.totalDue?.message} />
                    )}
                />
                <Controller
                    control={control}
                    name="minimumDue"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Minimum Due" placeholder="500" keyboardType="numeric" onBlur={onBlur} onChangeText={onChange} value={value?.toString()} error={errors.minimumDue?.message} />
                    )}
                />
                <Controller
                    control={control}
                    name="statementDate"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Statement Date (YYYY-MM-DD)" placeholder="2023-01-01" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.statementDate?.message} />
                    )}
                />
                <Controller
                    control={control}
                    name="dueDate"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField label="Due Date (YYYY-MM-DD)" placeholder="2023-01-20" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.dueDate?.message} />
                    )}
                />

                <Button title="Save Bill" onPress={handleSubmit(onSubmit)} loading={isLoading} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: spacing.m },
    title: { marginBottom: spacing.l, textAlign: 'center' }
});
