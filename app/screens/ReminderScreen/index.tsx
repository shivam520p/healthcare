import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    ScrollView,
    Image,
} from 'react-native';
import { CustomInput, PharmaCards, ScreenHeader } from '../../components';
import { colors, fonts } from '../../config';
import { reminderCardData } from '../../data';
import { FileUpload, UploadArrow } from '../../assets/icons';
import { useAction } from '../../context/ActionContext';
import { rfs, rh, rw } from '../../utils';

const ReminderScreen = () => {
    const {
        uploadLink,
        setUploadLink,
        showLinkModal,
        setShowLinkModal,
        handleFileUpload,
        handleLinkSubmit,
        handleContinue,
        apiLoading,
        uploadedFile,
        clearUploadedFile,
    } = useAction();

    const clearLink = () => {
        setUploadLink('');
    };

    return (
        <View style={styles.container}>
            <ScreenHeader title="Mohali" isLocation />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.wrapper}>
                    <Text style={styles.titleText}>Pharmacy Nearby</Text>
                    <PharmaCards data={reminderCardData} />

                    <View style={styles.uploadSection}>
                        <Text style={styles.uploadText}>Upload Prescription</Text>
                        {uploadedFile ? (
                            <View style={styles.previewCard}>
                                <Image
                                    source={{ uri: uploadedFile.uri }}
                                    style={styles.previewImage}
                                />
                                <TouchableOpacity onPress={clearUploadedFile}>
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        ) : uploadLink ? (
                            <View style={styles.previewCard}>
                                <Text style={styles.linkLabel}>
                                    Prescription Link
                                </Text>
                                <Text
                                    style={styles.linkText}
                                    numberOfLines={2}
                                >
                                    {uploadLink}
                                </Text>
                                <TouchableOpacity onPress={clearLink}>
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <>
                                <Text style={styles.uploadDesc}>
                                    We’ll suggest pharmacies matching your prescription
                                </Text>
                                <View style={styles.buttonBox}>
                                    <TouchableOpacity
                                        style={styles.uploadBtn}
                                        onPress={() => setShowLinkModal(true)}
                                    >
                                        <FileUpload />
                                        <Text style={styles.uploadBtnText}>
                                            Upload Link
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.uploadBtn}
                                        onPress={handleFileUpload}
                                    >
                                        <UploadArrow />
                                        <Text style={styles.uploadBtnText}>
                                            Upload File
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </>
                        )}
                    </View>
                    <TouchableOpacity
                        style={[styles.continueBtn, apiLoading && { opacity: 0.6 }]}
                        onPress={handleContinue}
                        disabled={apiLoading}
                    >
                        <Text style={styles.continueText}>
                            {apiLoading ? 'Uploading...' : 'Continue'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <Modal visible={showLinkModal} transparent animationType="fade">
                <View style={styles.modalBackdrop}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>
                            Paste Prescription Link
                        </Text>
                        <CustomInput
                            icon="Link"
                            placeholder="https://example.com/prescription"
                            value={uploadLink}
                            onChangeText={setUploadLink}
                        />
                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setShowLinkModal(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleLinkSubmit}
                            >
                                <Text style={styles.saveText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    wrapper: {
        paddingHorizontal: rw(5),
        paddingBottom: rh(3),
        gap: rh(1.5),
    },
    titleText: {
        fontSize: rfs(3),
        fontFamily: fonts.semiBold,
        color: colors.black,
    },
    uploadSection: {
        marginTop: rh(2),
    },
    uploadText: {
        fontSize: rfs(3),
        fontFamily: fonts.semiBold,
        textAlign: 'center',
        color: colors.black,
    },
    uploadDesc: {
        fontSize: rfs(2.4),
        fontFamily: fonts.regular,
        textAlign: 'center',
        lineHeight: rfs(3),
    },
    buttonBox: {
        height: rh(18),
        marginTop: rh(2),
        borderWidth: 0.6,
        borderRadius: rw(4),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    uploadBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: rw(2),
        paddingVertical: rh(1.5),
    },
    uploadBtnText: {
        fontSize: rfs(2.4),
        fontFamily: fonts.medium,
        color: colors.black,
    },
    continueBtn: {
        marginTop: rh(1),
        height: rh(6),
        borderRadius: rw(3),
        backgroundColor: colors.success,
        alignItems: 'center',
        justifyContent: 'center',
    },
    continueText: {
        fontSize: rfs(2.6),
        fontFamily: fonts.semiBold,
        color: colors.white,
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBox: {
        width: '85%',
        backgroundColor: colors.white,
        borderRadius: rw(4),
        padding: rw(5),
    },
    modalTitle: {
        fontSize: rfs(2.8),
        fontFamily: fonts.medium,
        marginBottom: rh(1),
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: rw(2)
    },
    cancelButton: {
        borderColor: colors.error,
        borderWidth: 0.5,
        paddingHorizontal: rw(3),
        paddingVertical: rw(1),
        borderRadius: rw(2)
    },
    cancelText: {
        color: colors.error,
        fontFamily: fonts.medium,
    },
    saveButton: {
        backgroundColor: colors.success,
        borderWidth: 0.5,
        borderColor: colors.success,
        paddingHorizontal: rw(4),
        paddingVertical: rw(1),
        borderRadius: rw(2)
    },
    saveText: {
        color: colors.white,
        fontFamily: fonts.semiBold,
    },
    previewCard: {
        marginTop: rh(2),
        borderWidth: 0.6,
        borderRadius: rw(4),
        padding: rw(3),
        alignItems: 'center',
        gap: rh(1),
    },
    previewImage: {
        width: '100%',
        height: rh(22),
        borderRadius: rw(3),
        resizeMode: 'cover',
    },
    removeText: {
        color: colors.error,
        fontFamily: fonts.medium,
        fontSize: rfs(2.2),
    },
    linkLabel: {
        fontSize: rfs(2.4),
        fontFamily: fonts.medium,
        color: colors.black,
    },
    linkText: {
        fontSize: rfs(2.2),
        fontFamily: fonts.regular,
        color: colors.primary,
        textAlign: 'center',
    },
})

export default ReminderScreen
