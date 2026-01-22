import React, { useEffect, useRef, useState } from 'react';
import {
    StyleSheet,
    FlatList,
    Animated,
    View,
    Text,
    Image,
    TouchableOpacity,
    Modal,
    Linking,
    Alert,
} from 'react-native';
import { EmptyState, Lucide, ScreenHeader } from '../../components';
import { colors, fonts } from '../../config';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useData } from '../../context';
import { formatDate, rfs, rh, rw } from '../../utils';

const Reminders = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    const { isLoading, allPrescription, fetchAllPrescription } = useData();

    useEffect(() => {
        fetchAllPrescription();
    }, []);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const openLink = async (url: string) => {
        try {
            if (url.startsWith('https')) Linking.openURL(url);
        } catch {
            Alert.alert('Invalid link', 'Unable to open this link');
        }
    };

    const renderItem = ({ item }: any) => {
        const isImage = item.type === 'image';
        const handlePress = () => {
            if (isImage) {
                setPreviewImage(item.fileUrl);
            } else {
                openLink(item.fileUrl);
            }
        };

        return (
            <TouchableOpacity
                activeOpacity={0.85}
                style={styles.card}
                onPress={handlePress}
            >
                {isImage ? (
                    <Image
                        source={{ uri: item.fileUrl }}
                        style={styles.thumbnail}
                    />
                ) : (
                    <View style={styles.linkPreview}>
                        <Lucide icon="Link" color="#fff" size={rh(2.8)} />
                    </View>
                )}
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>
                        {isImage ? 'Image Prescription' : 'Link Prescription'}
                    </Text>
                    <Text style={styles.cardDate}>
                        {formatDate(item.createdAt)}
                    </Text>
                </View>
                <Lucide
                    icon="Eye"
                    size={rh(2.6)}
                />
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.wrapper}>
            <ScreenHeader
                title="Reminders"
                onBackPress={() => navigation.goBack()}
            />
            <Animated.View
                style={[
                    styles.container,
                    {
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }],
                    },
                ]}
            >
                {!isLoading && allPrescription?.length === 0 ? (
                    <EmptyState />
                ) : (
                    <FlatList
                        data={allPrescription}
                        keyExtractor={(item) => item._id}
                        renderItem={renderItem}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: rh(4) }}
                    />
                )}
            </Animated.View>

            <Modal
                visible={!!previewImage}
                transparent
                animationType="fade"
                onRequestClose={() => setPreviewImage(null)}
            >
                <View style={styles.imageModalBackdrop}>
                    <TouchableOpacity
                        style={styles.imageModalClose}
                        onPress={() => setPreviewImage(null)}
                    >
                        <Lucide icon="X" size={rh(3)} color="#fff" />
                    </TouchableOpacity>

                    <Image
                        source={{ uri: previewImage ?? '' }}
                        style={styles.fullImage}
                    />
                </View>
            </Modal>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: colors.white,
    },
    container: {
        flex: 1,
        paddingHorizontal: rw(5),
    },
    card: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: rw(4),
        padding: rw(3),
        marginBottom: rh(1.5),
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
    },
    thumbnail: {
        width: rw(14),
        height: rw(14),
        borderRadius: rw(3),
        backgroundColor: "#eee",
    },
    linkPreview: {
        width: rw(14),
        height: rw(14),
        borderRadius: rw(3),
        backgroundColor: colors.success,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContent: {
        flex: 1,
        marginLeft: rw(3),
    },
    cardTitle: {
        fontSize: rfs(2.4),
        fontFamily: fonts.semiBold,
        color: colors.black,
    },
    cardDate: {
        fontSize: rfs(2.1),
        fontFamily: fonts.regular,
        color: '#333',
    },
    imageModalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullImage: {
        width: '90%',
        height: '75%',
        resizeMode: 'contain',
    },
    imageModalClose: {
        position: 'absolute',
        top: rh(6),
        right: rw(5),
        zIndex: 10,
    },
});

export default Reminders;
