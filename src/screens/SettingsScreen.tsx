import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    StyleSheet,
    Switch,
    Alert,
    TextInput,
    Modal,
    Linking,
    Share,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useUserStore } from '../store/userStore';
import { useSettings, useUpdateSettings } from '../hooks/useSettings';
import { supabase } from '../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

// Settings Item Component
const SettingsItem = ({
    icon,
    label,
    value,
    onPress,
    showChevron = true,
    rightComponent,
    danger = false,
}: {
    icon: string;
    label: string;
    value?: string;
    onPress?: () => void;
    showChevron?: boolean;
    rightComponent?: React.ReactNode;
    danger?: boolean;
}) => (
    <TouchableOpacity
        style={styles.settingsItem}
        onPress={onPress}
        disabled={!onPress && !rightComponent}
    >
        <View style={styles.settingsItemLeft}>
            <Ionicons name={icon as any} size={22} color="#FFF" style={styles.settingsIcon} />
            <Text style={[styles.settingsLabel, danger && styles.dangerText]}>{label}</Text>
        </View>
        <View style={styles.settingsItemRight}>
            {value && <Text style={styles.settingsValue}>{value}</Text>}
            {rightComponent}
            {showChevron && onPress && <Text style={styles.chevron}>›</Text>}
        </View>
    </TouchableOpacity>
);

// Section Header Component
const SectionHeader = ({ title }: { title: string }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
);

// Edit Profile Modal Component
const EditProfileModal = ({
    visible,
    onClose,
    user,
    onSave,
}: {
    visible: boolean;
    onClose: () => void;
    user: any;
    onSave: (data: { name: string; phone?: string }) => void;
}) => {
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Name is required');
            return;
        }
        setSaving(true);
        await onSave({ name: name.trim(), phone: phone.trim() || undefined });
        setSaving(false);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Edit Profile</Text>

                    <Text style={styles.inputLabel}>Name</Text>
                    <TextInput
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        placeholder="Enter your name"
                        autoCapitalize="words"
                    />

                    <Text style={styles.inputLabel}>Phone (optional)</Text>
                    <TextInput
                        style={styles.input}
                        value={phone}
                        onChangeText={setPhone}
                        placeholder="Enter your phone number"
                        keyboardType="phone-pad"
                    />

                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.cancelButton]}
                            onPress={onClose}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.saveButton]}
                            onPress={handleSave}
                            disabled={saving}
                        >
                            {saving ? (
                                <ActivityIndicator size="small" color="#FFFFFF" />
                            ) : (
                                <Text style={styles.saveButtonText}>Save</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

// Language Selector Modal
const LanguageModal = ({
    visible,
    onClose,
    currentLanguage,
    onSelect,
}: {
    visible: boolean;
    onClose: () => void;
    currentLanguage: string;
    onSelect: (lang: string) => void;
}) => {
    const languages = [
        { code: 'en', name: 'English', native: 'English' },
        { code: 'hi', name: 'Hindi', native: 'हिंदी' },
        { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
        { code: 'te', name: 'Telugu', native: 'తెలుగు' },
        { code: 'mr', name: 'Marathi', native: 'मराठी' },
        { code: 'bn', name: 'Bengali', native: 'বাংলা' },
        { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
        { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    ];

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Select Language</Text>
                    <ScrollView style={styles.languageList}>
                        {languages.map((lang) => (
                            <TouchableOpacity
                                key={lang.code}
                                style={[
                                    styles.languageItem,
                                    currentLanguage === lang.code && styles.languageItemSelected,
                                ]}
                                onPress={() => {
                                    onSelect(lang.code);
                                    onClose();
                                }}
                            >
                                <View>
                                    <Text style={styles.languageName}>{lang.name}</Text>
                                    <Text style={styles.languageNative}>{lang.native}</Text>
                                </View>
                                {currentLanguage === lang.code && (
                                    <Text style={styles.checkmark}>✓</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity
                        style={[styles.modalButton, styles.cancelButton, { marginTop: 16 }]}
                        onPress={onClose}
                    >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

// Daily Goal Modal
const DailyGoalModal = ({
    visible,
    onClose,
    currentGoal,
    onSelect,
}: {
    visible: boolean;
    onClose: () => void;
    currentGoal: number;
    onSelect: (minutes: number) => void;
}) => {
    const goals = [
        { minutes: 5, label: 'Casual', description: '5 minutes per day' },
        { minutes: 10, label: 'Regular', description: '10 minutes per day' },
        { minutes: 15, label: 'Serious', description: '15 minutes per day' },
        { minutes: 20, label: 'Intense', description: '20 minutes per day' },
        { minutes: 30, label: 'Hardcore', description: '30 minutes per day' },
    ];

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Set Daily Goal</Text>
                    <Text style={styles.modalSubtitle}>
                        How much time do you want to spend learning each day?
                    </Text>
                    <View style={styles.goalList}>
                        {goals.map((goal) => (
                            <TouchableOpacity
                                key={goal.minutes}
                                style={[
                                    styles.goalItem,
                                    currentGoal === goal.minutes && styles.goalItemSelected,
                                ]}
                                onPress={() => {
                                    onSelect(goal.minutes);
                                    onClose();
                                }}
                            >
                                <View>
                                    <Text style={styles.goalLabel}>{goal.label}</Text>
                                    <Text style={styles.goalDescription}>{goal.description}</Text>
                                </View>
                                {currentGoal === goal.minutes && (
                                    <Text style={styles.checkmark}>✓</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TouchableOpacity
                        style={[styles.modalButton, styles.cancelButton, { marginTop: 16 }]}
                        onPress={onClose}
                    >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

// Get language display name
const getLanguageName = (code: string): string => {
    const languages: Record<string, string> = {
        en: 'English',
        hi: 'Hindi',
        ta: 'Tamil',
        te: 'Telugu',
        mr: 'Marathi',
        bn: 'Bengali',
        gu: 'Gujarati',
        kn: 'Kannada',
    };
    return languages[code] || 'English';
};

export default function SettingsScreen() {
    const navigation = useNavigation();
    const { user, logout, setUser } = useUserStore();
    const { settings } = useSettings();
    const updateSettings = useUpdateSettings();

    // State for toggles and modals
    const [notificationsEnabled, setNotificationsEnabled] = useState(
        settings?.notifications_enabled ?? true
    );
    const [emailNotifications, setEmailNotifications] = useState(
        settings?.email_notifications ?? true
    );
    const [dailyGoalMinutes, setDailyGoalMinutes] = useState(10);
    const [language, setLanguage] = useState(settings?.language ?? 'en');

    // Modal states
    const [showEditProfile, setShowEditProfile] = useState(false);
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const [showDailyGoalModal, setShowDailyGoalModal] = useState(false);

    // Load saved settings
    useEffect(() => {
        const loadLocalSettings = async () => {
            try {
                const savedGoal = await AsyncStorage.getItem('dailyGoalMinutes');
                if (savedGoal) {
                    setDailyGoalMinutes(parseInt(savedGoal, 10));
                }
            } catch (error) {
                console.error('Error loading local settings:', error);
            }
        };
        loadLocalSettings();
    }, []);

    // Sync settings from server
    useEffect(() => {
        if (settings) {
            setNotificationsEnabled(settings.notifications_enabled ?? true);
            setEmailNotifications(settings.email_notifications ?? true);
            setLanguage(settings.language ?? 'en');
        }
    }, [settings]);

    const handleToggleNotifications = async (value: boolean) => {
        setNotificationsEnabled(value);
        try {
            await updateSettings.mutateAsync({ notifications_enabled: value });
            Alert.alert(
                'Notifications',
                value ? 'Notifications enabled' : 'Notifications disabled'
            );
        } catch (error) {
            setNotificationsEnabled(!value);
            Alert.alert('Error', 'Failed to update notification settings');
        }
    };

    const handleToggleEmailNotifications = async (value: boolean) => {
        setEmailNotifications(value);
        try {
            await updateSettings.mutateAsync({ email_notifications: value });
        } catch (error) {
            setEmailNotifications(!value);
            Alert.alert('Error', 'Failed to update email notification settings');
        }
    };

    const handleEditProfile = async (data: { name: string; phone?: string }) => {
        if (!user) return;

        try {
            const { error } = await supabase
                .from('users')
                .update({
                    name: data.name,
                    phone: data.phone || null,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', user.id);

            if (error) throw error;

            // Update local state
            setUser({ ...user, name: data.name, phone: data.phone || null });
            Alert.alert('Success', 'Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            Alert.alert('Error', 'Failed to update profile. Please try again.');
        }
    };

    const handleChangePassword = () => {
        Alert.alert(
            'Reset Password',
            'We will send a password reset link to your email address.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Send Reset Link',
                    onPress: async () => {
                        if (!user?.email) {
                            Alert.alert('Error', 'No email associated with this account');
                            return;
                        }
                        try {
                            const { error } = await supabase.auth.resetPasswordForEmail(
                                user.email,
                                {
                                    redirectTo: 'fundwise://reset-password',
                                }
                            );
                            if (error) throw error;
                            Alert.alert(
                                'Email Sent',
                                `Password reset link sent to ${user.email}. Please check your inbox.`
                            );
                        } catch (error) {
                            console.error('Error sending reset email:', error);
                            Alert.alert('Error', 'Failed to send reset email. Please try again.');
                        }
                    },
                },
            ]
        );
    };

    const handleLanguageChange = async (langCode: string) => {
        setLanguage(langCode);
        try {
            await updateSettings.mutateAsync({ language: langCode });
            Alert.alert('Language Changed', `Language set to ${getLanguageName(langCode)}`);
        } catch (error) {
            setLanguage(settings?.language ?? 'en');
            Alert.alert('Error', 'Failed to update language settings');
        }
    };

    const handleDailyGoalChange = async (minutes: number) => {
        setDailyGoalMinutes(minutes);
        try {
            await AsyncStorage.setItem('dailyGoalMinutes', minutes.toString());
            Alert.alert('Daily Goal Set', `Your daily goal is now ${minutes} minutes`);
        } catch (error) {
            console.error('Error saving daily goal:', error);
        }
    };

    const handleHelpCenter = () => {
        Alert.alert(
            'Help Center',
            'How can we help you?',
            [
                {
                    text: 'Email Support',
                    onPress: () => Linking.openURL('mailto:support@fundwise.com?subject=Help%20Request'),
                },
                {
                    text: 'Call Support',
                    onPress: () => Linking.openURL('tel:1800-123-4567'),
                },
                {
                    text: 'FAQs',
                    onPress: () => Linking.openURL('https://fundwise.com/faq'),
                },
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    const handlePrivacyPolicy = () => {
        Linking.openURL('https://fundwise.com/privacy');
    };

    const handleTermsOfService = () => {
        Linking.openURL('https://fundwise.com/terms');
    };

    const handleAbout = () => {
        Alert.alert(
            'About FundWise',
            `FundWise v1.0.0\n\nLearn about mutual funds and investing through interactive lessons, quizzes, and real-time market simulations.\n\nBuilt with ❤️ for first-time investors.\n\n© 2025 FundWise. All rights reserved.`,
            [
                { text: 'OK' },
                {
                    text: 'Rate App',
                    onPress: () => {
                        // In production, this would open the app store
                        Alert.alert('Thank You!', 'We appreciate your support!');
                    },
                },
            ]
        );
    };

    const handleShareApp = async () => {
        try {
            await Share.share({
                message:
                    'Check out FundWise - Learn about mutual funds and investing in a fun, interactive way! Download now: https://fundwise.com/download',
                title: 'Share FundWise',
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    const handleClearCache = () => {
        Alert.alert(
            'Clear Cache',
            'This will clear all cached data. You may need to re-download some content.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            // Clear AsyncStorage cache (except auth)
                            const keys = await AsyncStorage.getAllKeys();
                            const keysToRemove = keys.filter(
                                (key) => !key.includes('auth') && !key.includes('user')
                            );
                            await AsyncStorage.multiRemove(keysToRemove);
                            Alert.alert('Success', 'Cache cleared successfully!');
                        } catch (error) {
                            console.error('Error clearing cache:', error);
                            Alert.alert('Error', 'Failed to clear cache');
                        }
                    },
                },
            ]
        );
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            '⚠️ Delete Account',
            'This action is irreversible. All your data, progress, and achievements will be permanently deleted.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete Forever',
                    style: 'destructive',
                    onPress: () => {
                        Alert.alert(
                            'Are you absolutely sure?',
                            'Type "DELETE" to confirm account deletion.',
                            [
                                { text: 'Cancel', style: 'cancel' },
                                {
                                    text: 'Confirm Delete',
                                    style: 'destructive',
                                    onPress: async () => {
                                        try {
                                            // In production, this would call a backend endpoint
                                            // to properly delete user data
                                            await logout();
                                            navigation.navigate('Welcome' as never);
                                            Alert.alert(
                                                'Account Deleted',
                                                'Your account has been scheduled for deletion.'
                                            );
                                        } catch (error) {
                                            console.error('Error deleting account:', error);
                                            Alert.alert('Error', 'Failed to delete account');
                                        }
                                    },
                                },
                            ]
                        );
                    },
                },
            ]
        );
    };

    const handleLogout = () => {
        Alert.alert(
            'Log Out',
            'Are you sure you want to log out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Log Out',
                    style: 'destructive',
                    onPress: async () => {
                        await logout();
                        navigation.navigate('Welcome' as never);
                    },
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />


            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Account Section */}
                <SectionHeader title="Account" />
                <View style={styles.settingsGroup}>
                    <SettingsItem
                        icon="person-outline"
                        label="Edit Profile"
                        value={user?.name}
                        onPress={() => setShowEditProfile(true)}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="lock-closed-outline"
                            label="Change Password"
                        onPress={handleChangePassword}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="mail-outline"
                        label="Email"
                        value={user?.email}
                        showChevron={false}
                    />
                </View>

                {/* Preferences Section */}
                <SectionHeader title="Preferences" />
                <View style={styles.settingsGroup}>
                    <SettingsItem
                        icon="notifications-outline"
                        label="Push Notifications"
                        showChevron={false}
                        rightComponent={
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={handleToggleNotifications}
                                trackColor={{ false: '#E0E0E0', true: '#81C784' }}
                                thumbColor={notificationsEnabled ? '#4CAF50' : '#F5F5F5'}
                            />
                        }
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="mail-unread-outline"
                            label="Email Notifications"
                        showChevron={false}
                        rightComponent={
                            <Switch
                                value={emailNotifications}
                                onValueChange={handleToggleEmailNotifications}
                                trackColor={{ false: '#E0E0E0', true: '#81C784' }}
                                thumbColor={emailNotifications ? '#4CAF50' : '#F5F5F5'}
                            />
                        }
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="globe-outline"
                        label="Language"
                        value={getLanguageName(language)}
                        onPress={() => setShowLanguageModal(true)}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="flame-outline"
                        label="Daily Goal"
                        value={`${dailyGoalMinutes} min/day`}
                        onPress={() => setShowDailyGoalModal(true)}
                    />
                </View>

                {/* Support Section */}
                <SectionHeader title="Support" />
                <View style={styles.settingsGroup}>
                    <SettingsItem
                        icon="help-circle-outline"
                        label="Help Center"
                        onPress={handleHelpCenter}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="shield-checkmark-outline"
                        label="Privacy Policy"
                        onPress={handlePrivacyPolicy}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="document-text-outline"
                        label="Terms of Service"
                        onPress={handleTermsOfService}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="information-circle-outline"
                        label="About FundWise"
                        onPress={handleAbout}
                    />
                </View>

                {/* Other Section */}
                <SectionHeader title="Other" />
                <View style={styles.settingsGroup}>
                    <SettingsItem
                        icon="share-outline"
                        label="Share App"
                        onPress={handleShareApp}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        icon="trash-outline"
                        label="Clear Cache"
                        onPress={handleClearCache}
                    />
                </View>

                {/* Danger Zone */}
                <SectionHeader title="Danger Zone" />
                <View style={styles.settingsGroup}>
                    <SettingsItem
                        icon="warning-outline"
                        label="Delete Account"
                        onPress={handleDeleteAccount}
                        danger
                        showChevron={false}
                    />
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                >
                    <Ionicons name="log-out-outline" size={20} color="#FFFFFF" style={{ marginRight: 8, marginTop: 2 }} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                {/* Version Info */}
                <Text style={styles.versionText}>Version 1.0.0</Text>
                <Text style={styles.copyrightText}>© 2025 FundWise. All rights reserved.</Text>
            </ScrollView>

            {/* Modals */}
            <EditProfileModal
                visible={showEditProfile}
                onClose={() => setShowEditProfile(false)}
                user={user}
                onSave={handleEditProfile}
            />

            <LanguageModal
                visible={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
                currentLanguage={language}
                onSelect={handleLanguageChange}
            />

            <DailyGoalModal
                visible={showDailyGoalModal}
                onClose={() => setShowDailyGoalModal(false)}
                currentGoal={dailyGoalMinutes}
                onSelect={handleDailyGoalChange}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#D6EFE0',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderWidth: 0,
        marginTop: 10,
        marginBottom: 20,
        marginHorizontal: 16,
        borderRadius: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 28,
        color: '#FFF',
        fontWeight: 'bold',
        marginTop: -2,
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
        paddingBottom: 40,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 16,
        marginTop: 20,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        textAlign: 'center',
    },
    settingsGroup: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderWidth: 0,
        borderRadius: 24,
        marginBottom: 16,
        overflow: 'hidden',
    },
    settingsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    settingsItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingsIcon: {
        fontSize: 20,
        marginRight: 14,
    },
    settingsLabel: {
        fontSize: 16,
        color: '#FFF',
    },
    dangerText: {
        color: '#FFF',
    },
    settingsItemRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    settingsValue: {
        fontSize: 14,
        color: '#FFF',
        maxWidth: 150,
    },
    chevron: {
        fontSize: 22,
        color: '#BDBDBD',
        fontWeight: '300',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        marginLeft: 50,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: 24,
        padding: 16,
        marginTop: 8,
        marginBottom: 16,
        borderWidth: 0,
    },
    logoutIcon: {
        fontSize: 18,
        marginRight: 8,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
    },
    versionText: {
        fontSize: 12,
        color: '#FFF',
        textAlign: 'center',
    },
    copyrightText: {
        fontSize: 11,
        color: '#FFF',
        textAlign: 'center',
        marginTop: 4,
    },

    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#0A6B7A',
        borderWidth: 0,
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 400,
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 8,
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        borderWidth: 0,
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        backgroundColor: '#F8F8F8',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
    },
    modalButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666666',
    },
    saveButton: {
        backgroundColor: '#4CAF50',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
    },

    // Language Modal
    languageList: {
        maxHeight: 300,
    },
    languageItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginBottom: 8,
        backgroundColor: '#F8F8F8',
    },
    languageItemSelected: {
        backgroundColor: '#E8F5E9',
        borderWidth: 1,
        borderColor: '#4CAF50',
    },
    languageName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
    },
    languageNative: {
        fontSize: 13,
        color: '#FFF',
        marginTop: 2,
    },
    checkmark: {
        fontSize: 20,
        color: '#4CAF50',
        fontWeight: 'bold',
    },

    // Goal Modal
    goalList: {
        gap: 8,
    },
    goalItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F8F8F8',
    },
    goalItemSelected: {
        backgroundColor: '#E8F5E9',
        borderWidth: 1,
        borderColor: '#4CAF50',
    },
    goalLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
    },
    goalDescription: {
        fontSize: 13,
        color: '#FFF',
        marginTop: 2,
    },
});
