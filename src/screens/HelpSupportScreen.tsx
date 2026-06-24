import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, StyleSheet, TextInput, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';

export default function HelpSupportScreen() {
    const navigation = useNavigation();
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = [
        { q: 'How do I earn certificates?', a: 'Complete all levels within a specific world to unlock its certificate in your Vault.' },
        { q: 'What is the Virtual Portfolio?', a: 'It allows you to simulate investments with virtual money to learn about market dynamics without real risk.' },
        { q: 'How is my progress saved?', a: 'Your progress is automatically synced to your account when you complete a lesson or quiz.' }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            
            {/* Glowing Blue Orb */}
            <View style={{
                position: 'absolute',
                top: -50,
                right: -100,
                width: 300,
                height: 300,
                borderRadius: 150,
                backgroundColor: '#00D09E',
                opacity: 0.15,
                transform: [{ scaleX: 2 }],
            }} />

            {/* Header */}
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Help & Support</Text>
                    <Image 
                        source={require('../../photos/mascott poses/guide.png')} 
                        style={{ width: 75, height: 75, resizeMode: 'contain', marginLeft: -5, marginTop: -10, marginBottom: -10 }} 
                    />
                </LinearGradient>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                
                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#FFF" />
                    <TextInput 
                        style={styles.searchInput}
                        placeholder="Search for help..."
                        placeholderTextColor="rgba(255, 255, 255, 0.95)"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Contact Options */}
                <View style={[styles.transparentCard, { marginBottom: 24 }]}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.sectionTitle}>Contact Us</Text>
                    </View>
                    <TouchableOpacity style={[styles.glassCard, { marginBottom: 16, padding: 12 }]} activeOpacity={0.7}>
                        <View style={[styles.contactRow, { paddingVertical: 4 }]}>
                            <View style={styles.contactIcon}>
                                <Ionicons name="chatbubbles" size={22} color="#FFF" />
                            </View>
                            <View style={styles.contactInfo}>
                                <Text style={styles.contactTitle}>Live Chat</Text>
                                <Text style={styles.contactDesc}>Talk to our support team.</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                        
                    <TouchableOpacity style={[styles.glassCard, { padding: 12 }]} activeOpacity={0.7}>
                        <View style={[styles.contactRow, { paddingVertical: 4 }]}>
                            <View style={styles.contactIcon}>
                                <Ionicons name="mail" size={22} color="#FFF" />
                            </View>
                            <View style={styles.contactInfo}>
                                <Text style={styles.contactTitle}>Email Us</Text>
                                <Text style={styles.contactDesc}>support@fundwise.com</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* FAQs */}
                <View style={[styles.transparentCard, { marginBottom: 24 }]}>
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.sectionTitle}>FAQs</Text>
                    </View>
                    {faqs.map((faq, index) => (
                        <View key={index} style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>{faq.q}</Text>
                            <Text style={styles.faqAnswer}>{faq.a}</Text>
                        </View>
                    ))}
                </View>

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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 24,
        borderWidth: 0,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#FFF',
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
        borderWidth: 0,
        borderRadius: 24,
        padding: 16,
    },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    contactIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    contactInfo: {
        flex: 1,
    },
    contactTitle: {
        fontSize: 16,
        ...FONTS.bodyBold,
        color: '#FFF',
        marginBottom: 4,
    },
    contactDesc: {
        fontSize: 13,
        color: '#FFF',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        marginVertical: 8,
    },
    faqCard: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderWidth: 0,
        borderRadius: 24,
        padding: 16,
        marginBottom: 12,
    },
    faqQuestion: {
        fontSize: 15,
        ...FONTS.bodyBold,
        color: '#FFF',
        marginBottom: 8,
    },
    faqAnswer: {
        fontSize: 14,
        color: '#FFF',
        lineHeight: 20,
    }
});
