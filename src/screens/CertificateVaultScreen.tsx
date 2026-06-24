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
import { LinearGradient } from 'expo-linear-gradient';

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
                <Text style={[styles.certLogoText, locked && styles.textLocked]}>FundWise</Text>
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
            <LinearGradient colors={['#0D9B6A', '#0B8B70']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.topBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Certificate Vault</Text>
                <View style={styles.headerSpacer} />
            </LinearGradient>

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
    container: { flex: 1, backgroundColor: '#D6EFE0',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 15,
        paddingHorizontal: 20,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 50,
        marginHorizontal: 16,
        borderRadius: 30,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderWidth: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 28,
        color: '#FFF',
        marginTop: -4,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSpacer: {
        width: 40,
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 20,
        marginBottom: 16,
        borderWidth: 0,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
    },
    statLabel: {
        fontSize: 14,
        color: '#FFF',
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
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
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
        borderRadius: 24,
        padding: 16,
        alignItems: 'center',
    },
    cardLocked: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        opacity: 0.9,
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
        fontSize: 14,
        fontWeight: '900',
        color: '#FFF',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    certTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 8,
        lineHeight: 20,
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    textLocked: {
        color: '#FFF',
    },
    certDate: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 12,
        opacity: 0.9,
    },
    viewButton: {
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    viewButtonText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#08756D',
    },
    lockedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 0,
    },
    lockedIcon: {
        fontSize: 12,
        marginRight: 4,
    },
    lockedText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFF',
    },
    upcomingSection: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 16,
    },
    summaryCard: {
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: 20,
        padding: 24,
        marginTop: 24,
        alignItems: 'center',
        borderWidth: 0,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 12,
    },
    summaryText: {
        fontSize: 14,
        color: '#FFF',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 16,
    },
    progressBar: {
        width: '100%',
        height: 10,
        backgroundColor: 'rgba(13, 155, 106, 0.75)',
        borderRadius: 5,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#00D09E',
        borderRadius: 5,
    },
    progressText: {
        fontSize: 12,
        color: '#FFF',
        fontWeight: 'bold',
    },
});
