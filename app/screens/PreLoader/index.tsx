import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../config';
import { rw } from '../../utils';
import { LottieAnimation } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

const PreLoader: React.FC = () => {
    const navigation =
        useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.reset({
                index: 0,
                routes: [{ name: 'BottomTabs' }],
            });
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.outerCircle}>
                <LottieAnimation
                    source={require('../../assets/json/wave-loader.json')}
                    style={{ width: rw(40), height: rw(40) }}
                    loop={true}
                />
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
    outerCircle: {
        width: rw(40),
        height: rw(40),
        borderRadius: rw(20),
        borderWidth: 2,
        borderColor: '#39c6c6',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default PreLoader;
