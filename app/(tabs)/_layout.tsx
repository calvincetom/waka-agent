import { Tabs } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { HomeIcon, TruckIcon, UserIcon, BanknotesIcon} from 'react-native-heroicons/outline';
import { HomeIcon as HomeIconSolid, TruckIcon as TruckIconSolid, UserIcon as UserIconSolid, BanknotesIcon as BanknotesIconSolid } from 'react-native-heroicons/solid';

function CustomTabBar() {
    const router = useRouter();
    const pathname = usePathname();
    
    // Hide tab bar on package detail screen
    if (pathname === '/package-detail' || '/createorderscreen') {
        return null;
    } 
    
    const tabs = [
        { 
            name: 'index', 
            title: 'Home', 
            IconOutline: HomeIcon, 
            IconSolid: HomeIconSolid, 
            route: '/' as const 
        },
        { 
            name: 'deliveries', 
            title: 'orders', 
            IconOutline: TruckIcon, 
            IconSolid: TruckIconSolid, 
            route: '/deliveries' as const 
        },
        { 
            name: 'profile', 
            title: 'profile', 
            IconOutline: UserIcon, 
            IconSolid: UserIconSolid, 
            route: '/profile' as const 
        },
        { 
            name: 'wallet', 
            title: 'wallet', 
            IconOutline: BanknotesIcon, 
            IconSolid: BanknotesIconSolid, 
            route: '/wallet' as const 
        },
    ];

    return (
        <View style={styles.customTabBar}>
            {tabs.map((tab) => {
                const isActive = pathname === tab.route;
                const IconComponent = isActive ? tab.IconSolid : tab.IconOutline;
                
                return (
                    <TouchableOpacity
                        key={tab.name}
                        style={[
                            styles.tabButton,
                            isActive ? styles.activeTab : styles.inactiveTab
                        ]}
                        onPress={() => router.push(tab.route)}
                    >
                        <IconComponent 
                            color={isActive ? '#080000ff' : '#ffffffff'} 
                            size={24}
                        />
                        {isActive && (
                            <Text style={styles.activeTabText}>
                                {tab.title}
                            </Text>
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

export default function TabLayout() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>
                <Tabs
                    screenOptions={{
                        headerShown: false,
                        tabBarStyle: { display: 'none' }, // Hide default tab bar
                    }}
                >
                    <Tabs.Screen name='index' />
                    <Tabs.Screen name='deliveries' />
                    <Tabs.Screen name='profile' />
                    <Tabs.Screen name='wallet' />
                    <Tabs.Screen name='package-detail' />
                </Tabs>
            </View>
            <CustomTabBar />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fef9f9ff', // Match your index background
    },
    contentContainer: {
        flex: 1,
        paddingBottom: 80, // Add padding to account for tab bar height
    },
    customTabBar: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#2c2c2c',
        borderRadius: 30,
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
    },
    tabButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 25,
        paddingVertical: 8,
    },
    activeTab: {
        backgroundColor: '#fffdfdff',
        paddingHorizontal: 16,
        minWidth: 80,
    },
    inactiveTab: {
        backgroundColor: 'transparent',
        paddingHorizontal: 12,
        minWidth: 48,
    },
    activeTabText: {
        color: '#0f0909ff',
        marginLeft: 6,
        fontWeight: '600',
        fontSize: 14,
    },
});