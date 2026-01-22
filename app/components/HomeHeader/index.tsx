import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Lucide from '../Lucide';
import { rh, rw } from '../../utils';

const HomeHeader: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row' }}>
                <Lucide icon="Menu" size={rh(3.5)} />
                <Image
                    source={require('../../assets/images/logo.jpg')}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>
            <TouchableOpacity style={styles.mic}>
                <Lucide icon="Mic" size={rh(2.5)} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: rh(8),
        paddingHorizontal: rw(4),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logo: {
        height: rh(4),
        width: rw(20),
    },
    mic: {
        width: rw(10),
        height: rw(10),
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: rw(5),
    },
});

export default HomeHeader;
