import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'
import { rh, rw, rfs } from '../../utils'
import { fonts } from '../../config'

const CardOne: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={styles.left}>
                <Text style={styles.title}>
                    Get the Best{'\n'}Medical Service
                </Text>
                <Text style={styles.desc}>
                    Rem illum facere quo corporis. Quis in saepe itaque ut quos pariatur.
                    Qui numquam rerum hic repudiandae rerum id amet tempore nam
                    molestias omnis qui earum voluptatem!
                </Text>
            </View>
            <View style={styles.right}>
                <Image
                    source={require('../../assets/images/docter.png')}
                    style={styles.image}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        height: rh(20),
        backgroundColor: '#C8F5C4',
        paddingHorizontal: rw(5),
        paddingVertical: rw(2),
        borderRadius: rw(4),
        overflow: 'hidden',
    },
    left: {
        flex: 0.80,
    },
    title: {
        fontSize: rfs(2.6),
        color: '#333',
        fontFamily: fonts.extraBold,
    },
    desc: {
        fontSize: rfs(1.6),
        color: '#444',
        fontFamily: fonts.bold,
    },
    right: {
        flex: 0.20,
    },
    image: {
        width: "100%",
        height: "100%",
    },
})

export default CardOne
