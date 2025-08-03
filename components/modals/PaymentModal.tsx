import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    Animated,
    Dimensions,
    StatusBar,
    Image,
    ScrollView,
    TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface PaymentMethod {
    id: string;
    name: string;
    type: 'cash' | 'airtel' | 'momo';
    icon?: string;
}

interface PaymentModalProps {
    visible: boolean;
    onClose: () => void;
    deliveryAmount: number;
    onPaymentConfirm: (method: PaymentMethod, mobileNumber: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
    visible,
    onClose,
    deliveryAmount,
    onPaymentConfirm,
}) => {
    const slideAnim = useRef(new Animated.Value(height)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
    const [mobileNumber, setMobileNumber] = useState<string>('0701234567');
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const checkScaleAnim = useRef(new Animated.Value(0)).current;
    const confettiAnim = useRef(new Animated.Value(0)).current;

    const paymentMethods: PaymentMethod[] = [
        { id: 'cash', name: 'Cash Payment', type: 'cash' },
        { id: 'airtel', name: 'Airtel Pay', type: 'airtel' },
        { id: 'momo', name: 'Momo Pay', type: 'momo' },
    ];

    useEffect(() => {
        if (visible) {
            // Show modal animation
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            // Hide modal animation
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: height,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    const handleClose = () => {
        Animated.parallel([
            Animated.timing(slideAnim, {
                toValue: height,
                duration: 250,
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }),
        ]).start(() => {
            onClose();
        });
    };

    const handleConfirmPayment = () => {
        if (selectedPaymentMethod) {
            // Show success dialog instead of closing immediately
            setShowSuccessDialog(true);

            // Animate check mark
            Animated.sequence([
                Animated.timing(checkScaleAnim, {
                    toValue: 1.2,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(checkScaleAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();

            // Animate confetti
            Animated.timing(confettiAnim, {
                toValue: 1,
                duration: 2500, // Slower confetti animation (was 1000ms, now 2500ms)
                useNativeDriver: true,
            }).start();

            // Remove auto close - only manual close now
        }
    };

    const handleSuccessClose = () => {
        setShowSuccessDialog(false);
        checkScaleAnim.setValue(0);
        confettiAnim.setValue(0);
        onPaymentConfirm(selectedPaymentMethod!, mobileNumber);
        onClose();
    };

    const getCurrentDate = () => {
        const now = new Date();
        return now.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const generateBillId = () => {
        return `#CL${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    };

    const getButtonText = () => {
        if (!selectedPaymentMethod) return 'Select Payment Method';

        switch (selectedPaymentMethod.type) {
            case 'cash':
                return 'Collect Payment';
            case 'airtel':
            case 'momo':
                return 'Request Payment';
            default:
                return 'Confirm Payment';
        }
    };

    const formatMobileNumber = (text: string) => {
        // Remove any non-numeric characters
        const cleaned = text.replace(/\D/g, '');

        // Limit to 10 digits for Ugandan numbers
        const limited = cleaned.slice(0, 10);

        setMobileNumber(limited);
    };

    const isValidUgandanNumber = (number: string) => {
        // Ugandan numbers are 10 digits starting with 07
        return /^07\d{8}$/.test(number);
    };

    const renderPaymentMethodIcon = (method: PaymentMethod) => {
        switch (method.type) {
            case 'cash':
                return (
                    <View style={styles.iconContainer}>
                        <MaterialCommunityIcons name="cash" size={24} color="#ffffff" />
                    </View>
                );
            case 'airtel':
                return (
                    <View style={styles.iconContainer}>
                        <Image
                            source={require('../../assets/images/airtel-pay.jpg')}
                            style={styles.paymentIcon}
                            resizeMode="contain"
                        />
                    </View>
                );
            case 'momo':
                return (
                    <View style={styles.iconContainer}>
                        <Image
                            source={require('../../assets/images/momo-pay.png')}
                            style={styles.paymentIcon}
                            resizeMode="contain"
                        />
                    </View>
                );
            default:
                return null;
        }
    };

    const requiresMobileNumber = selectedPaymentMethod?.type === 'airtel' || selectedPaymentMethod?.type === 'momo';

    return (
        <>
            <Modal
                visible={visible}
                transparent
                animationType="none"
                statusBarTranslucent
                onRequestClose={handleClose}
            >
                <StatusBar backgroundColor="rgba(0,0,0,0.8)" barStyle="light-content" />

                {/* Backdrop */}
                <Animated.View style={[styles.backdrop, { opacity: opacityAnim }]}>
                    <TouchableOpacity
                        style={styles.backdropTouchable}
                        activeOpacity={1}
                        onPress={handleClose}
                    />
                </Animated.View>

                {/* Modal Content */}
                <Animated.View
                    style={[
                        styles.modalContainer,
                        {
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handleClose} style={styles.backButton}>
                            <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>CHECKOUT</Text>
                        <View style={styles.headerSpacer} />
                    </View>

                    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                        <View style={styles.content}>
                            {/* Payment Methods Section */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Select payment method</Text>

                                {paymentMethods.map((method) => (
                                    <TouchableOpacity
                                        key={method.id}
                                        style={styles.paymentOption}
                                        onPress={() => setSelectedPaymentMethod(method)}
                                    >
                                        <View style={styles.radioButton}>
                                            {selectedPaymentMethod?.id === method.id && (
                                                <View style={styles.radioButtonSelected} />
                                            )}
                                        </View>

                                        <Text style={styles.paymentMethodText}>{method.name}</Text>

                                        {renderPaymentMethodIcon(method)}
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* Mobile Number Input */}
                            {requiresMobileNumber && (
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Enter mobile number</Text>

                                    <View style={styles.inputContainer}>
                                        <Text style={styles.countryCode}>+256</Text>
                                        <TextInput
                                            style={styles.mobileInput}
                                            value={mobileNumber}
                                            onChangeText={formatMobileNumber}
                                            placeholder="0701234567"
                                            placeholderTextColor="#888888"
                                            keyboardType="numeric"
                                            maxLength={10}
                                        />
                                    </View>

                                    {mobileNumber && !isValidUgandanNumber(mobileNumber) && (
                                        <Text style={styles.errorText}>Please enter a valid Ugandan mobile number (07XXXXXXXX)</Text>
                                    )}
                                </View>
                            )}

                            {/* Cost Breakdown */}
                            <View style={styles.section}>
                                <View style={styles.costRow}>
                                    <Text style={styles.costLabel}>Delivery cost</Text>
                                    <Text style={styles.costValue}>UGX {deliveryAmount.toLocaleString()}</Text>
                                </View>

                                <View style={styles.totalRow}>
                                    <Text style={styles.totalLabel}>TOTAL</Text>
                                    <Text style={styles.totalValue}>UGX {deliveryAmount.toLocaleString()}</Text>
                                </View>
                            </View>

                            {/* Confirm Button */}
                            <TouchableOpacity
                                style={[
                                    styles.confirmButton,
                                    (!selectedPaymentMethod || (requiresMobileNumber && !isValidUgandanNumber(mobileNumber))) && styles.confirmButtonDisabled
                                ]}
                                onPress={handleConfirmPayment}
                                disabled={!selectedPaymentMethod || (requiresMobileNumber && !isValidUgandanNumber(mobileNumber))}
                            >
                                <Text style={styles.confirmButtonText}>{getButtonText()}</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </Animated.View>
            </Modal>

            {/* Success Dialog */}
            <Modal
                visible={showSuccessDialog}
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={handleSuccessClose}
            >
                <TouchableOpacity
                    style={styles.successBackdrop}
                    activeOpacity={1}
                    onPress={handleSuccessClose}
                >
                    {/* Confetti Animation */}
                    <Animated.View
                        style={[
                            styles.confettiContainer,
                            {
                                opacity: confettiAnim,
                                transform: [{
                                    translateY: confettiAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [-50, 0]
                                    })
                                }]
                            }
                        ]}
                    >
                        {[...Array(20)].map((_, i) => {
                            const randomDirection = (Math.random() - 0.5) * 200;
                            const randomDelay = Math.random() * 500;
                            const randomStartY = Math.random() * -100; // Random starting Y position

                            return (
                                <Animated.View
                                    key={i}
                                    style={[
                                        styles.confetti,
                                        {
                                            left: `${Math.random() * 100}%`,
                                            top: randomStartY, // Random starting position above the screen
                                            backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][Math.floor(Math.random() * 5)],
                                            transform: [
                                                {
                                                    translateY: confettiAnim.interpolate({
                                                        inputRange: [0, 0.7, 1],
                                                        outputRange: [0, height * 0.6, height * 1.2]
                                                    })
                                                },
                                                {
                                                    translateX: confettiAnim.interpolate({
                                                        inputRange: [0, 0.3, 1],
                                                        outputRange: [0, randomDirection * 0.3, randomDirection]
                                                    })
                                                },
                                                {
                                                    rotate: confettiAnim.interpolate({
                                                        inputRange: [0, 1],
                                                        outputRange: ['0deg', `${720 + (Math.random() * 360)}deg`] // More rotation variation
                                                    })
                                                },
                                                {
                                                    scale: confettiAnim.interpolate({
                                                        inputRange: [0, 0.8, 1],
                                                        outputRange: [1, 1, 0]
                                                    })
                                                }
                                            ],
                                            opacity: confettiAnim.interpolate({
                                                inputRange: [0, 0.8, 1],
                                                outputRange: [1, 1, 0]
                                            })
                                        }
                                    ]}
                                />
                            );
                        })}
                    </Animated.View>

                    {/* Success Dialog */}
                    <TouchableOpacity
                        style={styles.successDialog}
                        activeOpacity={1}
                        onPress={(e) => e.stopPropagation()}
                    >
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleSuccessClose}
                        >
                            <MaterialCommunityIcons name="close" size={24} color="#666" />
                        </TouchableOpacity>

                        {/* Animated Check Icon */}
                        <Animated.View
                            style={[
                                styles.checkIconContainer,
                                {
                                    transform: [{ scale: checkScaleAnim }]
                                }
                            ]}
                        >
                            <MaterialCommunityIcons name="check-circle" size={80} color="#4CAF50" />
                        </Animated.View>

                        <Text style={styles.successTitle}>Payment Successful!</Text>
                        <Text style={styles.successDescription}>
                            Payment successful! Your transaction has been processed smoothly.
                        </Text>

                        <Text style={styles.amountLabel}>Amount</Text>
                        <Text style={styles.successAmount}>UGX {deliveryAmount.toLocaleString()}</Text>

                        <View style={styles.transactionDetails}>
                            <Text style={styles.transactionDate}>{getCurrentDate()}</Text>
                            <Text style={styles.bulletPoint}>•</Text>
                            <Text style={styles.billId}>Bill ID: {generateBillId()}</Text>
                        </View>

                        <View style={styles.actionButtons}>
                            <TouchableOpacity style={styles.downloadButton}>
                                <MaterialCommunityIcons name="download" size={20} color="#FF6B6B" />
                                <Text style={styles.downloadText}>Download</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.printButton}>
                                <MaterialCommunityIcons name="printer" size={20} color="#666" />
                                <Text style={styles.printText}>Print Receipt</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    backdropTouchable: {
        flex: 1,
    },
    modalContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#1a1a1a',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 50,
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 1,
    },
    headerSpacer: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    section: {
        backgroundColor: '#2a2a2a',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 16,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        marginBottom: 8,
    },
    radioButton: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#555555',
        marginRight: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioButtonSelected: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#00ff88',
    },
    paymentMethodText: {
        flex: 1,
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '500',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    paymentIcon: {
        width: 24,
        height: 24,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#3a3a3a',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 8,
    },
    countryCode: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
        marginRight: 8,
    },
    mobileInput: {
        flex: 1,
        color: '#ffffff',
        fontSize: 16,
        paddingVertical: 0,
    },
    errorText: {
        color: '#ff4444',
        fontSize: 14,
        marginTop: 4,
    },
    costRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    costLabel: {
        color: '#ffffff',
        fontSize: 16,
    },
    costValue: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderTopWidth: 1,
        borderTopColor: '#444444',
        marginTop: 8,
    },
    totalLabel: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
    },
    totalValue: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
    },
    confirmButton: {
        backgroundColor: '#FF8C00', // Orange color
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    confirmButtonDisabled: {
        backgroundColor: '#444444',
    },
    confirmButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },

    // Success Dialog Styles
    successBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    confettiContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
    },
    confetti: {
        position: 'absolute',
        width: Math.random() * 10 + 5, // Random width between 5-15
        height: Math.random() * 10 + 5, // Random height between 5-15
        borderRadius: Math.random() * 5,
    },
    successDialog: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        maxWidth: 350,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.25,
        shadowRadius: 15,
        elevation: 15,
    },
    closeButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        padding: 5,
    },
    checkIconContainer: {
        marginBottom: 20,
        marginTop: 10,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#333',
        marginBottom: 10,
        textAlign: 'center',
    },
    successDescription: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 25,
        lineHeight: 22,
    },
    amountLabel: {
        fontSize: 14,
        color: '#999',
        marginBottom: 5,
    },
    successAmount: {
        fontSize: 28,
        fontWeight: '700',
        color: '#333',
        marginBottom: 20,
    },
    transactionDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    transactionDate: {
        fontSize: 14,
        color: '#666',
    },
    bulletPoint: {
        fontSize: 14,
        color: '#666',
        marginHorizontal: 10,
    },
    billId: {
        fontSize: 14,
        color: '#666',
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0F0',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
        flex: 0.48,
        justifyContent: 'center',
    },
    downloadText: {
        color: '#FF6B6B',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
    printButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
        flex: 0.48,
        justifyContent: 'center',
    },
    printText: {
        color: '#666',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
});

export default PaymentModal;