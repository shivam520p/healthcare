import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { colors, fonts } from '../../config';
import { CardOne, CardTwo, HomeHeader } from '../../components';
import { rh, rw, rfs } from '../../utils';
import { homeListData } from '../../data';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const cardOneX = useRef(new Animated.Value(-width)).current;
    const cardTwoX = useRef(new Animated.Value(width)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(cardOneX, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(cardTwoX, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handleTabNavigation = (link?: string) => {
        if (!link) return;
        navigation.navigate(link as never);
    };

    return (
        <View style={styles.container}>
            <HomeHeader />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.gridContainer}>
                    {homeListData.map((item, index) => (
                        <TouchableOpacity activeOpacity={0.6} onPress={() => handleTabNavigation(item.link)} key={index} style={styles.gridItem}>
                            <Text style={styles.gridText}>{item.title}</Text>
                            <Image
                                source={item.image as any}
                                style={styles.gridImage}
                                resizeMode="contain"
                            />
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.banner}>
                    <Text style={styles.bannerTitle}>
                        UPLOAD PRESCRIPTION
                    </Text>
                    <Text style={styles.bannerDesc}>
                        Upload a Prescription and Tell Us What you Need.
                        We do the Rest. !
                    </Text>
                    <View style={styles.bottomContainer}>
                        <Text style={styles.offerText}>
                            Flat 25% OFF ON{'\n'}MEDICINES
                        </Text>
                        <TouchableOpacity style={styles.orderButton} activeOpacity={0.6}>
                            <Text style={styles.orderText}>ORDER NOW</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.cardContainer}>
                    <Animated.View style={{ transform: [{ translateX: cardOneX }] }}>
                        <CardOne />
                    </Animated.View>

                    <Animated.View style={{ transform: [{ translateX: cardTwoX }] }}>
                        <CardTwo />
                    </Animated.View>
                </View>

            </ScrollView>
            <View style={styles.sideEffect} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        position: 'relative',
        zIndex: 1,
    },
    scrollContent: {
        paddingBottom: rh(4),
    },
    sideEffect: {
        position: 'absolute',
        left: 0,
        bottom: rh(16),
        height: rh(15),
        width: rw(35),
        borderTopRightRadius: rw(5),
        borderBottomRightRadius: rw(5),
        backgroundColor: '#F5E1E9',
        zIndex: -1,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: rw(4),
        marginTop: rh(1),
    },
    gridItem: {
        width: '48%',
        height: rh(6),
        borderWidth: 1,
        borderColor: '#6C6060',
        borderRadius: rw(3),
        paddingHorizontal: rw(4),
        marginBottom: rh(2),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    gridText: {
        fontSize: rfs(2.2),
        color: colors.black,
        fontFamily: fonts.semiBold
    },
    gridImage: {
        width: rw(8),
        height: rw(8),
    },
    banner: {
        paddingHorizontal: rw(5),
        borderRadius: rw(3),
        paddingBottom: rw(5),
    },
    bannerTitle: {
        fontSize: rfs(2.5),
        color: colors.black,
        fontFamily: fonts.extraBold
    },
    bannerDesc: {
        fontSize: rfs(1.8),
        color: '#555',
        marginBottom: rh(1.5),
        fontFamily: fonts.semiBold,
    },
    bottomContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    offerText: {
        fontSize: rfs(1.8),
        color: '#444',
        fontFamily: fonts.extraBold,
    },
    orderButton: {
        backgroundColor: '#1E7BE6',
        paddingVertical: rh(1.2),
        paddingHorizontal: rw(6),
        borderRadius: rw(3),
        alignSelf: 'flex-start',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
    },
    orderText: {
        color: colors.white,
        fontSize: rfs(2),
        fontFamily: fonts.extraBold,
        letterSpacing: 1.5,
    },
    cardContainer: {
        paddingHorizontal: rw(4),
        gap: rw(4),
    }
});

export default HomeScreen;
