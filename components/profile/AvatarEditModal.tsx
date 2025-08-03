// components/profile/AvatarEditModal.tsx
import React from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Image,
} from 'react-native';

interface AvatarEditModalProps {
    visible: boolean;
    currentAvatar: string;
    onClose: () => void;
    onAvatarChange: (uri: string) => void;
}
import { CameraIcon, PhotoIcon, TrashIcon } from 'react-native-heroicons/outline';

export const AvatarEditModal: React.FC<AvatarEditModalProps> = ({
    visible,
    currentAvatar,
    onClose,
    onAvatarChange,
}) => {
    const handleCameraPress = () => {
        // Implement camera functionality
        Alert.alert('Camera', 'Camera functionality would be implemented here');
        onClose();
    };

    const handleGalleryPress = () => {
        // Implement gallery functionality
        Alert.alert('Gallery', 'Gallery functionality would be implemented here');
        onClose();
    };

    const handleRemovePress = () => {
        onAvatarChange('');
        onClose();
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Change Profile Photo</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.closeButton}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <Image
                        source={{ uri: currentAvatar || 'https://via.placeholder.com/120' }}
                        style={styles.previewAvatar}
                    />

                    <View style={styles.options}>
                        <TouchableOpacity style={styles.option} onPress={handleCameraPress}>
                            <CameraIcon size={20} color="#000" style={styles.optionIcon} />
                            <Text style={styles.optionText}>Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.option} onPress={handleGalleryPress}>
                            <PhotoIcon size={20} color="#000" style={styles.optionIcon} />
                            <Text style={styles.optionText}>Choose from Gallery</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.option} onPress={handleRemovePress}>
                            <TrashIcon size={20} color="#000" style={styles.optionIcon} />
                            <Text style={styles.optionText}>Remove Photo</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        width: '90%',
        maxWidth: 400,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
    },
    closeButton: {
        fontSize: 20,
        color: '#666',
    },
    previewAvatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignSelf: 'center',
        marginBottom: 24,
        backgroundColor: '#e0f2e7',
    },
    options: {
        gap: 16,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#f8f9fa',
        borderRadius: 8,
    },
    optionIcon: {
        width: 20,
        height: 20,
        marginRight: 12,
    },

    optionText: {
        fontSize: 16,
        color: '#000',
    },
});