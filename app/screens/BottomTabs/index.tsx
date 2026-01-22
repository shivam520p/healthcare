import React, { useCallback } from 'react';
import { StatusBar, StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Lucide } from '../../components';
import { IconName, RootStackTabList } from '../../types';
import { rfs, rh, rw } from '../../utils';
import { colors, fonts } from '../../config';
import HomeScreen from '../HomeScreen';
import ReminderScreen from '../ReminderScreen';

const Tab = createBottomTabNavigator<RootStackTabList>();

const iconForRoute = (routeName: keyof RootStackTabList): IconName => {
    switch (routeName) {
        case 'Pharmacy':
            return 'MapPinned';
        case 'Reminder':
            return 'Calendar';
        default:
            return 'Home';
    }
};

const BottomTabs: React.FC = () => {
    const renderTabIcon = useCallback(
        (route: RouteProp<RootStackTabList, keyof RootStackTabList>, focused: boolean) => {
            const iconName = iconForRoute(route.name);
            return (
                <Lucide
                    icon={iconName}
                    size={rh(3.2)}
                    color={focused ? '#47C2C4' : 'gray'}
                />
            );
        },
        []
    );
    const renderTabLabel = useCallback(
        (routeName: string, focused: boolean) => (
            <Text
                style={[
                    styles.label,
                    { color: focused ? '#47C2C4' : '#9e9e9e' },
                ]}
                numberOfLines={1}
            >
                {routeName}
            </Text>
        ),
        []
    );

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused }) => renderTabIcon(route as any, focused),
                    tabBarLabel: ({ focused }) => renderTabLabel((route as any).name, focused),
                    tabBarActiveTintColor: '#47C2C4',
                    tabBarInactiveTintColor: 'gray',
                    tabBarStyle: styles.tabBar,
                })}
            >
                <Tab.Screen name="Pharmacy" component={HomeScreen} />
                <Tab.Screen name="Reminder" component={ReminderScreen} />
            </Tab.Navigator>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    tabBar: {
        backgroundColor: '#D9D9D9',
        height: rh(8),
        borderTopWidth: 0,
        paddingVertical: rh(1),
        alignItems: 'center',
    },
    label: {
        fontFamily: fonts.medium,
        marginTop: rw(1),
        fontSize: rfs(1.8),
    },
});

export default BottomTabs;
