// components/profile/ProfileHeader.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

interface ProfileHeaderProps {
    avatar: string;
    name: string;
    email: string;
    onEditAvatar: () => void;
    onEditProfile: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
    avatar,
    name,
    email,
    onEditAvatar,
    onEditProfile,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onEditAvatar} style={styles.avatarContainer}>
                <Image source={{ uri: avatar || 'https://via.placeholder.com/100' }} style={styles.avatar} />
                <View style={styles.editBadge}>
                    <Text style={styles.editIcon}>✏️</Text>
                </View>
            </TouchableOpacity>

            <Text style={styles.name}>{name}</Text>
            <Text style={styles.email}>{email}</Text>

            <TouchableOpacity style={styles.editButton} onPress={onEditProfile}>
                <Text style={styles.editButtonText}>Edit profile</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: '#fff',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#e0f2e7',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#000',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
        padding: 4, // Add padding to ensure icon fits
    },
    editIcon: {
        fontSize: 12,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#000',
    },
    email: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    editButton: {
        backgroundColor: '#000',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 24,
    },
    editButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});