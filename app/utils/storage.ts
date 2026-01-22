import AsyncStorage from '@react-native-async-storage/async-storage';

export const setStorage = async <T>(key: string, value: T): Promise<boolean> => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
        return true;
    } catch (error) {
        console.error('setStorage error:', error);
        return false;
    }
};

export const getStorage = async <T>(key: string): Promise<T | null> => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue !== null ? (JSON.parse(jsonValue) as T) : null;
    } catch (error) {
        console.error('getStorage error:', error);
        return null;
    }
};

export const removeStorage = async (key: string): Promise<boolean> => {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('removeStorage error:', error);
        return false;
    }
};

export const clearStorage = async (): Promise<boolean> => {
    try {
        await AsyncStorage.clear();
        return true;
    } catch (error) {
        console.error('clearStorage error:', error);
        return false;
    }
};
