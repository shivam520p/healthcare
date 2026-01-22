import React, { useEffect, useRef, useCallback } from 'react';
import {
    View,
    StyleSheet,
    StatusBar,
    Animated,
    Easing,
    Text,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { colors, fonts } from '../../config';
import { getStorage, rfs, rw } from '../../utils';

const { width, height } = Dimensions.get('window');
const MAX_SCALE = Math.max(width, height) / rw(35) + 0.5;

const SplashScreen: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleInAnim = useRef(new Animated.Value(1.15)).current;
    const expandAnim = useRef(new Animated.Value(1)).current;

    const startAnimation = useCallback(() => {
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(scaleInAnim, {
                    toValue: 1,
                    duration: 500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(expandAnim, {
                toValue: MAX_SCALE,
                duration: 1000,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const checkAuthStatus = useCallback(async () => {
        try {
            const token = await getStorage('token');
            navigation.replace(token ? 'BottomTabs' : 'LoginScreen');
        } catch (error) {
            navigation.replace('LoginScreen');
        }
    }, []);

    useEffect(() => {
        startAnimation();
        const timer = setTimeout(checkAuthStatus, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="light-content"
            />
            <Animated.View
                style={[
                    styles.circleBg,
                    {
                        opacity: fadeAnim,
                        transform: [
                            { scale: scaleInAnim },
                            { scale: expandAnim },
                        ],
                    },
                ]}
            />
            <View style={styles.textContainer}>
                <Text style={styles.mainText}>Healthcare</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleBg: {
        position: 'absolute',
        width: rw(70),
        height: rw(70),
        borderRadius: rw(35),
        backgroundColor: colors.primary,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    textContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    mainText: {
        fontSize: rfs(5.5),
        letterSpacing: 1,
        color: colors.white,
        fontFamily: fonts.semiBold,
    },
});

export default SplashScreen;
