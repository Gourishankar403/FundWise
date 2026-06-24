import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';

export default function PrivacySecurityScreen() {
    const navigation = useNavigation();
    const [twoFactor, setTwoFactor] = useState(false);
    const [dataSharing, setDataSharing] = useState(true);
    const [marketingEmails, setMarketingEmails] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Privacy & Security</Text>
                    <Image 
                        source={require('../../photos/mascott poses/finny image.png')} 
                        style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} 
                    />
                </LinearGradient>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                
                {/* Security Section */}
                <View style={[styles.transparentCard, { marginBottom: 24 }]}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.sectionTitle}>Security</Text>
                    </View>
                    <View style={[styles.glassCard, { marginBottom: 16 }]}>
                        <View style={[styles.settingRow, { paddingVertical: 0 }]}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingTitle}>Two-Factor Authentication</Text>
                                <Text style={styles.settingDesc}>Add an extra layer of security to your account.</Text>
                            </View>
                            <Switch 
                                value={twoFactor} 
                                onValueChange={setTwoFactor} 
                                trackColor={{ false: 'rgba(255,255,255,0.2)', true: 'rgba(255,255,255,0.6)' }} 
                                thumbColor="#FFF" 
                            />
                        </View>
                    </View>
                    
                    <TouchableOpacity style={styles.glassCard} activeOpacity={0.7}>
                        <View style={[styles.actionRow, { paddingVertical: 0 }]}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingTitle}>Change Password</Text>
                                <Text style={styles.settingDesc}>Update your account password regularly.</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Data Privacy Section */}
                <View style={[styles.transparentCard, { marginBottom: 24 }]}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.sectionTitle}>Data & Privacy</Text>
                    </View>
                    <View style={[styles.glassCard, { marginBottom: 16 }]}>
                        <View style={[styles.settingRow, { paddingVertical: 0 }]}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingTitle}>Analytics & Diagnostics</Text>
                                <Text style={styles.settingDesc}>Share anonymous usage data to help us improve.</Text>
                            </View>
                            <Switch 
                                value={dataSharing} 
                                onValueChange={setDataSharing} 
                                trackColor={{ false: 'rgba(255,255,255,0.2)', true: 'rgba(255,255,255,0.6)' }} 
                                thumbColor="#FFF" 
                            />
                        </View>
                    </View>
                    
                    <View style={styles.glassCard}>
                        <View style={[styles.settingRow, { paddingVertical: 0 }]}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingTitle}>Marketing Communications</Text>
                                <Text style={styles.settingDesc}>Receive emails about new features and offers.</Text>
                            </View>
                            <Switch 
                                value={marketingEmails} 
                                onValueChange={setMarketingEmails} 
                                trackColor={{ false: 'rgba(255,255,255,0.2)', true: 'rgba(255,255,255,0.6)' }} 
                                thumbColor="#FFF" 
                            />
                        </View>
                    </View>
                </View>

                {/* Legal Section */}
                <View style={[styles.transparentCard, { marginBottom: 24 }]}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.sectionTitle}>Legal</Text>
                    </View>
                    <TouchableOpacity style={[styles.glassCard, { marginBottom: 16 }]} activeOpacity={0.7}>
                        <View style={[styles.actionRow, { paddingVertical: 0 }]}>
                            <Text style={[styles.settingTitle, { marginBottom: 0 }]}>Terms of Service</Text>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.glassCard} activeOpacity={0.7}>
                        <View style={[styles.actionRow, { paddingVertical: 0 }]}>
                            <Text style={[styles.settingTitle, { marginBottom: 0 }]}>Privacy Policy</Text>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.deleteButton}>
                    <Text style={styles.deleteButtonText}>Delete Account</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#D6EFE0',
    },
    headerWrapper: {
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 10,
        backgroundColor: 'transparent',
    },
    headerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderRadius: RADIUS.xxl || 24,
        borderWidth: 0,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSpacer: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 60,
    },
    transparentCard: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: RADIUS.xxl || 24,
        padding: 24,
        borderWidth: 0,
    },
    sectionTitle: {
        fontSize: 26,
        ...FONTS.displayBold,
        color: '#FFF',
        marginTop: 0,
        marginBottom: 20,
        textAlign: 'center',
    },
    glassCard: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: 24,
        padding: 16,
        borderWidth: 0,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    settingInfo: {
        flex: 1,
        paddingRight: 16,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 4,
    },
    settingDesc: {
        fontSize: 14,
        color: '#FFF',
        lineHeight: 20,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        marginVertical: 8,
    },
    deleteButton: {
        marginTop: 10,
        padding: 16,
        borderRadius: 24,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderWidth: 0,
        alignItems: 'center',
    },
    deleteButtonText: {
        fontSize: 16,
        ...FONTS.bodyBold,
        color: '#FFF',
    }
});
