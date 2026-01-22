import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LottieView from 'lottie-react-native';

type Props = {
    source: any;
    autoPlay?: boolean;
    loop?: boolean;
    style?: ViewStyle;
    speed?: number;
};

const LottieAnimation: React.FC<Props> = ({
    source,
    autoPlay = true,
    loop = true,
    speed = 1,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            <LottieView
                source={source}
                autoPlay={autoPlay}
                loop={loop}
                speed={speed}
                style={StyleSheet.absoluteFill}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 160,
        height: 160,
    },
});

export default LottieAnimation;
