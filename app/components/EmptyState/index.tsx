import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../config';

const EmptyState = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>💊</Text>
            <Text style={styles.title}>No Reminders Yet</Text>
            <Text style={styles.subtitle}>
                Upload a prescription to see reminders here.
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 80,
        alignItems: 'center',
    },
    emoji: {
        fontSize: 42,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 12,
        color: colors.black,
    },
    subtitle: {
        fontSize: 13,
        color: "#555",
        marginTop: 6,
        textAlign: 'center',
        width: '70%',
    },
});

export default EmptyState;