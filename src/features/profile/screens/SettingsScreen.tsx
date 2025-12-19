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
import { useAppSelector } from '../../../app/store';
import { useUpdateProfileMutation } from '../../auth/api';

const settingsSchema = z.object({
    salaryDate: z.string().transform(Number).refine(n => n >= 1 && n <= 31, 'Day must be 1-31'),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

export const SettingsScreen = () => {
    const { user } = useAppSelector(state => state.auth);
    const [updateProfile, { isLoading }] = useUpdateProfileMutation();

    const { control, handleSubmit, formState: { errors } } = useForm<SettingsFormData>({
        resolver: zodResolver(settingsSchema),
        defaultValues: { salaryDate: user?.salaryDate || 1 }
    });

    const onSubmit = async (data: SettingsFormData) => {
        try {
            await updateProfile({ salaryDate: data.salaryDate }).unwrap();
            Alert.alert('Success', 'Settings updated');
        } catch (err) {
            Alert.alert('Error', 'Failed to update settings');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={[typography.h2, styles.title]}>Settings</Text>

            <Controller
                control={control}
                name="salaryDate"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label="Salary Date (Day of Month)"
                        placeholder="1-31"
                        keyboardType="number-pad"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value?.toString()}
                        error={errors.salaryDate?.message}
                    />
                )}
            />

            <Button title="Save Changes" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.button} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: spacing.l, backgroundColor: colors.background },
    title: { marginBottom: spacing.xl },
    button: { marginTop: spacing.m }
});
