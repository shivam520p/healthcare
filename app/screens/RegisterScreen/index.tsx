import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../../config';
import { rfs, rh, rw } from '../../utils';
import { CustomInput } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context';

const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const { registerForm, handleChange, errors, apiLoading, handleRegister } = useAuth();
    const isButtonDisabled = apiLoading || !registerForm.fullName || !registerForm.email || !registerForm.password;

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.container}>
                        <View style={styles.topBarContainer}>
                            <Text style={styles.topText}>REGISTER</Text>
                        </View>
                        <Text style={styles.mainText}>Healthcare</Text>
                        <View style={styles.form}>
                            <View style={styles.inputContainer}>
                                <CustomInput
                                    icon="User"
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                    value={registerForm.fullName}
                                    onChangeText={(text: string) =>
                                        handleChange('register', 'fullName', text)
                                    }
                                    error={errors.fullName}
                                />
                                <CustomInput
                                    icon="Mail"
                                    label="Email Id"
                                    placeholder="Enter your email"
                                    keyboardType="email-address"
                                    value={registerForm.email}
                                    onChangeText={(text: string) =>
                                        handleChange('register', 'email', text)
                                    }
                                    error={errors.email}
                                />
                                <CustomInput
                                    icon="Lock"
                                    label="Password"
                                    placeholder="Enter your password"
                                    secureTextEntry
                                    value={registerForm.password}
                                    onChangeText={(text: string) =>
                                        handleChange('register', 'password', text)
                                    }
                                    error={errors.password}
                                />
                            </View>
                            <TouchableOpacity
                                style={styles.forgotContainer}
                                onPress={() => console.log('Forgot Password')}
                            >
                                <Text style={styles.forgotText}>
                                    Forgot Password?
                                </Text>
                            </TouchableOpacity>

                            <View style={styles.registerContainer}>
                                <Text style={styles.registerText}>
                                    Already Have an Account?
                                </Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('LoginScreen')}
                                >
                                    <Text style={styles.registerLink}>
                                        {' '}Click here to Login
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={[styles.loginButton, isButtonDisabled && { opacity: 0.7 }]}
                                onPress={handleRegister}
                                activeOpacity={0.8}
                                disabled={isButtonDisabled}
                            >
                                <Text style={styles.loginText}>
                                    {apiLoading ? <ActivityIndicator size="small" color={colors.white} /> : "REGISTER"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    scrollView: {
        flex: 1,
        paddingVertical: rh(2),
    },
    scrollContent: {
        paddingBottom: rh(3),
    },
    container: {
        flex: 1,
        paddingHorizontal: rw(6),
    },
    topBarContainer: {
        height: rh(10),
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: rh(2)
    },
    topText: {
        fontSize: rfs(2.5),
        textTransform: 'uppercase',
        color: colors.black,
        fontFamily: fonts.semiBold,
    },
    mainText: {
        fontSize: rfs(4.5),
        letterSpacing: 1,
        color: colors.black,
        textAlign: 'center',
        marginBottom: rh(5),
        fontFamily: fonts.medium
    },
    form: {
        marginTop: rh(2),
    },
    inputContainer: {
        gap: rh(4),
    },
    forgotContainer: {
        alignItems: 'flex-end',
        marginTop: rh(1),
    },
    forgotText: {
        fontSize: rfs(2),
        color: colors.link,
        fontFamily: fonts.semiBold
    },
    loginButton: {
        marginTop: rh(4),
        height: rh(6),
        backgroundColor: colors.primary,
        borderRadius: rw(3),
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginText: {
        color: colors.white,
        fontSize: rfs(2.5),
        fontFamily: fonts.semiBold
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: rh(3),
    },
    registerText: {
        fontSize: rfs(2),
        color: colors.black,
        fontFamily: fonts.semiBold
    },
    registerLink: {
        fontSize: rfs(2),
        color: colors.link,
        fontFamily: fonts.semiBold
    },
});

export default RegisterScreen;
