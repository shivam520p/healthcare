import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { CustomInputProps } from '../../types';
import { rfs, rh, rw } from '../../utils';
import Lucide from '../Lucide';
import { fonts } from '../../config';

const CustomInput: React.FC<CustomInputProps> = ({
    label,
    value,
    placeholder,
    onChangeText,
    keyboardType,
    error,
    secureTextEntry = false,
    maxLength,
    readOnly = false,
    icon,
}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const isSecure = secureTextEntry && !isPasswordVisible;

    return (
        <View style={styles.wrapper}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View
                style={[
                    styles.inputContainer,
                    { borderColor: error ? '#E53935' : '#000' },
                ]}
            >
                {icon && (
                    <Lucide
                        icon={icon}
                        size={20}
                        color="#777"
                        style={styles.icon}
                    />
                )}

                <TextInput
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor="#777"
                    onChangeText={onChangeText}
                    keyboardType={keyboardType}
                    secureTextEntry={isSecure}
                    maxLength={maxLength}
                    editable={!readOnly}
                    style={styles.input}
                />

                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() =>
                            setIsPasswordVisible((prev) => !prev)
                        }
                    >
                        <Lucide
                            icon={isPasswordVisible ? 'EyeOff' : 'Eye'}
                            size={20}
                            color="#777"
                        />
                    </TouchableOpacity>
                )}
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: rh(2),
    },
    label: {
        position: 'absolute',
        top: -rfs(1.2),
        left: rw(5),
        backgroundColor: '#fff',
        paddingHorizontal: rw(1.5),
        fontSize: rfs(1.7),
        zIndex: 10,
        fontFamily: fonts.semiBold,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: rh(6),
        borderWidth: 0.5,
        borderRadius: rw(3),
        paddingHorizontal: rw(3.5),
    },
    icon: {
        marginRight: rw(3),
    },
    input: {
        flex: 1,
        fontSize: rfs(2),
        paddingVertical: 0,
        fontFamily: fonts.medium,
    },
    error: {
        color: '#E53935',
        fontSize: rfs(1.8),
        marginTop: rh(0.5),
        fontFamily: fonts.medium,
    },
});

export default CustomInput;
