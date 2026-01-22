import React from 'react'
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Platform,
} from 'react-native'
import { rfs, rh, rw } from '../../utils'
import { fonts } from '../../config'

const CardTwo: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={styles.left}>
                <View style={styles.offerRow}>
                    <View style={styles.uptoWrap}>
                        <Text style={styles.upto}>UPTO</Text>
                    </View>
                    <View style={styles.offerTextWrap}>
                        <Text style={styles.percent}>80%</Text>
                        <Text style={styles.offer}>offer</Text>
                    </View>
                </View>
                <Text style={styles.subtitle}>On Health Products</Text>
                <TouchableOpacity activeOpacity={0.6} style={styles.button}>
                    <Text style={styles.buttonText}>SHOP NOW</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.right}>
                <Image
                    source={require('../../assets/images/vitamin.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#DAD6FF',
        borderRadius: rw(4),
        padding: rw(5),
        alignItems: 'center',
        height: Platform.OS === 'ios' ? rh(22) : rh(20),
        overflow: 'hidden',
    },
    left: {
        flex: 0.55,
        justifyContent: 'center',
    },
    offerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    uptoWrap: {
        width: rw(12),
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginRight: -rw(1.5),
        marginLeft: -rw(3),
    },
    upto: {
        fontSize: rfs(2.3),
        fontFamily: fonts.extraBold,
        color: '#000',
        transform: [{ rotate: '-90deg' }],
    },
    offerTextWrap: {
        justifyContent: 'center',
    },
    percent: {
        fontSize: rfs(5),
        fontFamily: fonts.extraBold,
        color: '#000',
    },
    offer: {
        fontSize: rfs(2.6),
        fontFamily: fonts.extraBold,
        color: '#000',
        marginTop: -rh(1.5)
    },
    subtitle: {
        fontSize: rfs(2),
        fontFamily: fonts.bold,
        color: '#000',
        marginBottom: rh(1.4),
    },
    button: {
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
    buttonText: {
        color: '#fff',
        fontSize: rfs(2),
        fontFamily: fonts.extraBold,
        letterSpacing: 1.5,
    },
    right: {
        flex: 0.45,
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    image: {
        width: rw(28),
        height: rh(18),
    },
})

export default CardTwo
