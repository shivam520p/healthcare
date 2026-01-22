import * as LucideIcons from 'lucide-react-native';
import { ViewStyle, StyleProp } from 'react-native';

export type IconName = LucideProps['icon'];

export interface LucideProps {
    icon: keyof typeof LucideIcons;
    size?: number;
    color?: string;
    style?: StyleProp<ViewStyle>;
    title?: string;
    strokeWidth?: number;
}

export interface SkeletonProps {
    width?: number;
    height?: number;
    borderRadius?: number;
    style?: ViewStyle | ViewStyle[];
};

export type RootStackParamList = {
    SplashScreen: undefined;
    LoginScreen: undefined;
    RegisterScreen: undefined;
    BottomTabs: undefined;
    Reminders: undefined;
    PreLoader: undefined;
}

export type RootStackTabList = {
    Pharmacy: undefined;
    Reminder: undefined;
}

export interface CustomInputProps {
    label?: string;
    value: string;
    placeholder?: string;
    onChangeText: (text: string) => void;
    keyboardType?: any;
    error?: string;
    secureTextEntry?: boolean;
    maxLength?: number;
    color?: string;
    fontFamily?: string;
    readOnly?: boolean;
    icon: IconName;
}

export interface ReminderCards {
    id: string;
    title: string;
    distance: string;
    rating: number;
    review: number;
    image: string;
}

export interface PrescriptionData {
    _id: string;
    userId: string;
    type: string;
    fileUrl: string
    createdAt: string;
}