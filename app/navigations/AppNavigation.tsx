import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { BottomTabs, LoginScreen, PreLoader, RegisterScreen, Reminders, SplashScreen } from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation = () => {
    return (
        <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
            <Stack.Screen name="BottomTabs" component={BottomTabs} />
            <Stack.Screen name="Reminders" component={Reminders} />
            <Stack.Screen name="PreLoader" component={PreLoader} />
        </Stack.Navigator>
    )
}

export default AppNavigation