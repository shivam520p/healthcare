import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";
import { Alert, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { getStorage, manageUserAuth, setStorage } from "../../utils";

interface LoginForm {
    email: string;
    password: string;
}
interface RegisterForm {
    fullName: string;
    email: string;
    password: string;
}
interface ErrorState {
    fullName: string;
    email: string;
    password: string;
}
interface AuthContextType {
    apiLoading: boolean;
    token: string | null;
    loginForm: LoginForm;
    registerForm: RegisterForm;
    errors: ErrorState;
    handleChange: (
        form: "login" | "register",
        field: string,
        value: string
    ) => void;
    handleLogin: () => Promise<void>;
    handleRegister: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialLoginForm: LoginForm = {
    email: "",
    password: "",
};
const initialRegisterForm: RegisterForm = {
    fullName: "",
    email: "",
    password: "",
};
const initialErrors: ErrorState = {
    fullName: "",
    email: "",
    password: "",
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const navigation =
        useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [apiLoading, setApiLoading] = useState(false);
    const [token, setToken] = useState<string | null>(null);

    const [loginForm, setLoginForm] =
        useState<LoginForm>(initialLoginForm);
    const [registerForm, setRegisterForm] =
        useState<RegisterForm>(initialRegisterForm);
    const [errors, setErrors] =
        useState<ErrorState>(initialErrors);

    const validateField = (field: string, value: string) => {
        switch (field) {
            case "fullName":
                setErrors((p) => ({
                    ...p,
                    fullName: value.trim() ? "" : "Full name is required",
                }));
                break;
            case "email":
                setErrors((p) => ({
                    ...p,
                    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                        ? ""
                        : "Invalid email address",
                }));
                break;
            case "password":
                setErrors((p) => ({
                    ...p,
                    password:
                        value.length >= 6
                            ? ""
                            : "Password must be at least 6 characters",
                }));
                break;
        }
    };

    const handleChange = (
        form: "login" | "register",
        field: string,
        value: string
    ) => {
        if (form === "login") {
            setLoginForm((p) => ({ ...p, [field]: value }));
        } else {
            setRegisterForm((p) => ({ ...p, [field]: value }));
        }
        validateField(field, value);
    };

    const handleLogin = async () => {
        Keyboard.dismiss();
        setApiLoading(true);
        try {
            const resJson = await manageUserAuth(loginForm, 'login-with-email');
            if (resJson.success && resJson.message) {
                await setStorage("token", resJson.token);
                setToken(resJson.token);
                setLoginForm(initialLoginForm);
                setRegisterForm(initialRegisterForm);
                navigation.reset({
                    index: 0,
                    routes: [{ name: "PreLoader" }],
                });
            } else {
                Alert.alert("Error", resJson.message)
            }
        } catch (error) {
            console.error("Error to login user", error);
        } finally {
            setApiLoading(false);
        }
    };

    const handleRegister = async () => {
        Keyboard.dismiss();
        setApiLoading(true);
        try {
            const resJson = await manageUserAuth(registerForm, 'register');
            if (resJson.success && resJson.message) {
                setRegisterForm(initialRegisterForm);
                setLoginForm(initialLoginForm);
                navigation.navigate("LoginScreen");
            } else {
                Alert.alert("Error", resJson.message)
            }
        } catch (error) {
            console.error("Error to login user", error);
        } finally {
            setApiLoading(false);
        }
    };

    useEffect(() => {
        (async () => {
            const storedToken = await getStorage("token");
            if (storedToken && typeof storedToken === "string") {
                setToken(storedToken);
            }
        })();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                apiLoading,
                token,
                loginForm,
                registerForm,
                errors,
                handleChange,
                handleLogin,
                handleRegister,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext)!;