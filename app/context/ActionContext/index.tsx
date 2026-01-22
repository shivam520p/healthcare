import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';
import { openImagePicker, uploadPrescription, uploadPrescriptionLink } from '../../utils';
import { useAuth } from '../AuthContext';

interface ActionContextType {
    apiLoading: boolean;
    uploadedFile: any;
    uploadLink: string;
    showLinkModal: boolean;
    setUploadLink: (val: string) => void;
    setShowLinkModal: (val: boolean) => void;
    handleFileUpload: () => Promise<void>;
    handleLinkSubmit: () => void;
    handleContinue: () => Promise<void>;
    clearUploadedFile: () => void;
}

const ActionContext = createContext<ActionContextType | null>(null);

export const ActionProvider = ({ children }: { children: React.ReactNode }) => {
    const { token } = useAuth();

    const [apiLoading, setApiLoading] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<any>(null);
    const [uploadLink, setUploadLink] = useState('');
    const [showLinkModal, setShowLinkModal] = useState(false);

    const handleFileUpload = async () => {
        try {
            const file = await openImagePicker();
            if (!file) return;
            setUploadedFile(file);
            setUploadLink('');
        } catch {
            Alert.alert('Upload failed', 'Could not select file');
        }
    };

    const handleLinkSubmit = () => {
        if (!uploadLink.trim()) {
            Alert.alert('Invalid link', 'Please enter a valid link');
            return;
        }
        setUploadedFile(null);
        setShowLinkModal(false);
    };

    const clearUploadedFile = () => {
        setUploadedFile(null);
    };

    const handleContinue = async () => {
        if (!token) return;
        if (!uploadedFile && !uploadLink) {
            Alert.alert('Upload required', 'Upload file or provide link');
            return;
        }
        try {
            setApiLoading(true);
            if (uploadedFile) {
                const formData = new FormData();
                formData.append('file', {
                    uri: uploadedFile.uri,
                    name: uploadedFile.name ?? 'prescription.jpg',
                    type: uploadedFile.type ?? 'image/jpeg',
                } as any);
                const resJson = await uploadPrescription(formData, token);
                if (resJson.success && resJson.message) {
                    Alert.alert('Success', resJson.message);
                    setUploadedFile(null);
                    setUploadLink('');
                } else {
                    Alert.alert('Error', resJson.message);
                }
            } else {
                const resJson = await uploadPrescriptionLink({ link: uploadLink }, token);
                if (resJson.success && resJson.message) {
                    Alert.alert('Success', resJson.message);
                    setUploadedFile(null);
                    setUploadLink('');
                } else {
                    Alert.alert('Error', resJson.message);
                }
            }
        } catch (e: any) {
            Alert.alert('Error', e.message || 'Something went wrong');
        } finally {
            setApiLoading(false);
        }
    };

    return (
        <ActionContext.Provider
            value={{
                apiLoading,
                uploadedFile,
                uploadLink,
                showLinkModal,
                setUploadLink,
                setShowLinkModal,
                handleFileUpload,
                handleLinkSubmit,
                handleContinue,
                clearUploadedFile,
            }}
        >
            {children}
        </ActionContext.Provider>
    );
};

export const useAction = () => useContext(ActionContext)!;
