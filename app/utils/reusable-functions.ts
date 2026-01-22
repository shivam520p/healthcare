import { ImageLibraryOptions, launchImageLibrary } from "react-native-image-picker";

export const openImagePicker = (): Promise<any | null> => {
    const options: ImageLibraryOptions = {
        mediaType: "mixed",
        includeBase64: false,
        maxHeight: 2000,
        maxWidth: 2000,
    };
    return new Promise((resolve, reject) => {
        launchImageLibrary(options, response => {
            if (response.didCancel) {
                resolve(null);
                return;
            }
            if (response.errorCode) {
                reject(response.errorMessage);
                return;
            }
            if (response.assets && response.assets.length > 0) {
                resolve(response.assets[0]);
            } else {
                resolve(null);
            }
        });
    });
};

export const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });