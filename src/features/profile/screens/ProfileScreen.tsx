import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppSelector, useAppDispatch } from '../../../app/store';
import { logout } from '../../auth/slice';
import { Button } from '../../../components/Button';
import { colors } from '../../../app/theme/colors';
import { spacing } from '../../../app/theme/spacing';
import { typography } from '../../../app/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const ProfileScreen = () => {
    const { user } = useAppSelector(state => state.auth);
    const dispatch = useAppDispatch();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={typography.h1}>Profile</Text>
            </View>

            <View style={styles.card}>
                <Text style={typography.label}>Mobile</Text>
                <Text style={typography.h3}>{user?.mobile}</Text>
            </View>

            <View style={styles.card}>
                <Text style={typography.label}>Reward Points</Text>
                <Text style={[typography.h1, { color: colors.primary }]}>{user?.points || 0}</Text>
            </View>

            <Button
                title="Settings"
                variant="secondary"
                onPress={() => navigation.navigate('Settings')}
                style={{ marginTop: spacing.l }}
            />

            <Button
                title="Logout"
                variant="outline"
                onPress={() => dispatch(logout())}
                style={{ marginTop: spacing.m }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: spacing.m },
    header: { marginBottom: spacing.l },
    card: { backgroundColor: colors.white, padding: spacing.m, borderRadius: 12, marginBottom: spacing.m }
});
