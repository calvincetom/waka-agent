// components/profile/SettingsTab.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import {
    BuildingStorefrontIcon,
    ChatBubbleBottomCenterTextIcon,
    BellIcon,
    HashtagIcon,
    ArrowRightOnRectangleIcon
} from 'react-native-heroicons/outline';
import { FingerPrintIcon } from 'react-native-heroicons/solid';

interface SettingsTabProps {
    settings: {
        pushNotifications: boolean;
        faceId: boolean;
    };
    onSettingChange: (setting: string, value: boolean) => void;
    onLogout: () => void;
    onNavigate: (screen: string) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
    settings,
    onSettingChange,
    onLogout,
    onNavigate,
}) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>overview</Text>
                <TouchableOpacity style={styles.menuItem} onPress={() => onNavigate('MyStores')}>
                    <View style={styles.menuLeft}>
                        <BuildingStorefrontIcon size={20} color="#000" style={styles.menuIcon} />
                        <Text style={styles.menuText}>My Outlets</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>2</Text>
                        </View>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={() => onNavigate('Support')}>
                    <View style={styles.menuLeft}>
                        <ChatBubbleBottomCenterTextIcon size={20} color="#000" style={styles.menuIcon} />
                        <Text style={styles.menuText}>Support</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                <View style={styles.toggleItem}>
                    <View style={styles.menuLeft}>
                        <BellIcon size={20} color="#000" style={styles.menuIcon} />
                        <Text style={styles.menuText}>Push notifications</Text>
                    </View>
                    <Switch
                        value={settings.pushNotifications}
                        onValueChange={(value) => onSettingChange('pushNotifications', value)}
                    />
                </View>

                <View style={styles.toggleItem}>
                    <View style={styles.menuLeft}>
                        <FingerPrintIcon size={20} color="#000" style={styles.menuIcon} />
                        <Text style={styles.menuText}>Biometrics</Text>
                    </View>
                    <Switch
                        value={settings.faceId}
                        onValueChange={(value) => onSettingChange('faceId', value)}
                    />
                </View>

                <TouchableOpacity style={styles.menuItem} onPress={() => onNavigate('PinCode')}>
                    <View style={styles.menuLeft}>
                        <HashtagIcon size={20} color="#000" style={styles.menuIcon} />
                        <Text style={styles.menuText}>PIN Code</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.logoutItem} onPress={onLogout}>
                    <ArrowRightOnRectangleIcon size={20} color="#ef4444" style={styles.logoutIcon} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    section: {
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    toggleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        width: 20,
        height: 20,
        marginRight: 12,
    },
    menuText: {
        fontSize: 16,
        color: '#000',
        marginRight: 8,
    },
    badge: {
        backgroundColor: '#22c55e',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    arrow: {
        fontSize: 16,
        color: '#666',
    },
    logoutItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    logoutIcon: {
        width: 20,
        height: 20,
        marginRight: 12,
    },
    logoutText: {
        fontSize: 16,
        color: '#ef4444',
        fontWeight: '500',
    },
});
