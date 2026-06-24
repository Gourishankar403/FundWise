import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    Dimensions,
    Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../store/userStore';
import { useWorlds } from '../hooks/useLearning';

const { width } = Dimensions.get('window');

// Certificate Card Component
const CertificateCard = ({
    title,
    worldNumber,
    date,
    locked = false,
    onDownload,
    onView
}: {
    title: string;
    worldNumber: number;
    date?: string;
    locked?: boolean;
    onDownload?: () => void;
    onView?: () => void;
}) => (
    <View style={[styles.certificateCard, locked && styles.cardLocked]}>
        {/* Certificate Header */}
        <View style={styles.certHeader}>
            <View style={styles.certLogo}>
                <Text style={styles.certLogoIcon}>🦊</Text>
                <Text style={styles.certLogoText}>FundWise</Text>
            </View>
        </View>

        {/* Certificate Content */}
        <Text style={[styles.certTitle, locked && styles.textLocked]}>
            {locked ? `World ${worldNumber}: Locked` : title}
        </Text>

        {!locked && date && (
            <Text style={styles.certDate}>{date}</Text>
        )}

        {/* Action Button */}
        {!locked ? (
            <TouchableOpacity style={styles.viewButton} onPress={onView}>
                <Text style={styles.viewButtonText}>View Certificate</Text>
            </TouchableOpacity>
        ) : (
            <View style={styles.lockedBadge}>
                <Text style={styles.lockedIcon}>🔒</Text>
                <Text style={styles.lockedText}>Complete World {worldNumber}</Text>
            </View>
        )}
    </View>
);

export default function CertificateVaultScreen() {
    const navigation = useNavigation();
    const { user } = useUserStore();
    const { worlds } = useWorlds();

    // Filter completed worlds for certificates
    const completedWorlds = worlds?.filter(w =>
        w.progress && w.levels_completed === w.total_levels && w.total_levels > 0
    ) || [];

    // Mock certificates data
    const certificates = [
        {
            id: '1',
            title: 'World 1: Basics of Mutual Funds',
            worldNumber: 1,
            date: 'May 10, 2021',
            locked: false
        },
        {
            id: '2',
            title: 'World 2: Basics of Mutual Funds',
            worldNumber: 2,
            date: 'May 15, 2021',
            locked: false
        },
        {
            id: '3',
            title: 'World 5: Basics of Mutual Funds',
            worldNumber: 5,
            date: 'May 15, 2021',
            locked: false
        },
        {
            id: '4',
            title: 'World 5: Basics of Mutual Funds',
            worldNumber: 5,
            date: 'May 15, 2021',
            locked: false
        },
    ];

    // Add locked certificates for remaining worlds
    const lockedCertificates = worlds
        ?.filter(w => !completedWorlds.find(cw => cw.id === w.id))
        .slice(0, 2)
        .map((world, index) => ({
            id: `locked-${index}`,
            title: world.display_name,
            worldNumber: world.order_index,
            locked: true,
        })) || [];

    const handleViewCertificate = (cert: any) => {
        Alert.alert(
            'Certificate',
            `${cert.title}\n\nCompleted on: ${cert.date}\n\nThis certificate recognizes your mastery of ${cert.title.toLowerCase()}.`,
            [
                { text: 'Download', onPress: () => handleDownload(cert) },
                { text: 'Close', style: 'cancel' }
            ]
        );
    };

    const handleDownload = (cert: any) => {
        Alert.alert(
            'Download Certificate',
            'Certificate download will be available in a future update.',
            [{ text: 'OK' }]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Certificate Vault</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{certificates.length}</Text>
                    <Text style={styles.statLabel}>Earned</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{30 - certificates.length}</Text>
                    <Text style={styles.statLabel}>Remaining</Text>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Earned Certificates */}
                <View style={styles.certificateGrid}>
                    {certificates.map((cert) => (
                        <CertificateCard
                            key={cert.id}
                            title={cert.title}
                            worldNumber={cert.worldNumber}
                            date={cert.date}
                            locked={cert.locked}
                            onView={() => handleViewCertificate(cert)}
                            onDownload={() => handleDownload(cert)}
                        />
                    ))}
                </View>

                {/* Upcoming Milestones Section */}
                {lockedCertificates.length > 0 && (
                    <View style={styles.upcomingSection}>
                        <Text style={styles.sectionTitle}>Upcoming Milestones</Text>
                        <View style={styles.certificateGrid}>
                            {lockedCertificates.map((cert) => (
                                <CertificateCard
                                    key={cert.id}
                                    title={cert.title}
                                    worldNumber={cert.worldNumber}
                                    locked={true}
                                />
                            ))}
                        </View>
                    </View>
                )}

                {/* Achievement Summary */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>🎓 Your Learning Journey</Text>
                    <Text style={styles.summaryText}>
                        You've completed {certificates.length} out of 30 worlds! Keep learning to unlock more certificates and become a Mutual Fund Master.
                    </Text>
                    <View style={styles.progressBar}>
                        <View style={[
                            styles.progressFill,
                            { width: `${(certificates.length / 30) * 100}%` }
                        ]} />
                    </View>
                    <Text style={styles.progressText}>
                        {Math.round((certificates.length / 30) * 100)}% Complete
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F7FF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    backIcon: {
        fontSize: 28,
        color: '#5B9BD5',
        fontWeight: 'bold',
        marginTop: -2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    headerSpacer: {
        width: 40,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#5B9BD5',
    },
    statLabel: {
        fontSize: 14,
        color: '#7D7D7D',
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#E0E0E0',
        marginHorizontal: 20,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 4,
        paddingBottom: 40,
    },
    certificateGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    certificateCard: {
        width: (width - 52) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E8F5E9',
    },
    cardLocked: {
        opacity: 0.7,
        borderColor: '#E0E0E0',
    },
    certHeader: {
        marginBottom: 12,
    },
    certLogo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    certLogoIcon: {
        fontSize: 16,
        marginRight: 4,
    },
    certLogoText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#5B9BD5',
    },
    certTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 6,
        lineHeight: 16,
    },
    textLocked: {
        color: '#9E9E9E',
    },
    certDate: {
        fontSize: 10,
        color: '#7D7D7D',
        marginBottom: 12,
    },
    viewButton: {
        backgroundColor: '#5B9BD5',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    viewButtonText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    lockedIcon: {
        fontSize: 12,
        marginRight: 4,
    },
    lockedText: {
        fontSize: 10,
        color: '#9E9E9E',
    },
    upcomingSection: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    summaryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
        marginTop: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    summaryText: {
        fontSize: 14,
        color: '#666666',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 16,
    },
    progressBar: {
        width: '100%',
        height: 10,
        backgroundColor: '#E0E0E0',
        borderRadius: 5,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#4CAF50',
        borderRadius: 5,
    },
    progressText: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
    },
});
