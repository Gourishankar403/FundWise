import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
    Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAchievementsWithStatus } from '../hooks/useAchievements';
import { useUserStore } from '../store/userStore';

const { width } = Dimensions.get('window');

// Milestone Badge Component
const MilestoneBadge = ({
    icon,
    label,
    date,
    unlocked,
    color = '#5B9BD5'
}: {
    icon: string;
    label: string;
    date?: string;
    unlocked: boolean;
    color?: string;
}) => (
    <View style={[styles.milestoneBadge, !unlocked && styles.badgeLocked]}>
        <View style={[
            styles.badgeIconContainer,
            { backgroundColor: unlocked ? color + '20' : '#E0E0E0' }
        ]}>
            <Text style={[styles.badgeIcon, !unlocked && styles.iconLocked]}>
                {unlocked ? icon : '🔒'}
            </Text>
        </View>
        <Text style={[styles.badgeLabel, !unlocked && styles.textLocked]} numberOfLines={2}>
            {label}
        </Text>
        {date && unlocked && (
            <Text style={styles.badgeDate}>{date}</Text>
        )}
    </View>
);

// Section Component
const Section = ({
    title,
    children
}: {
    title: string;
    children: React.ReactNode;
}) => (
    <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionContent}>
            {children}
        </View>
    </View>
);

// Streak Badge Component
const StreakBadge = ({
    days,
    icon,
    date,
    unlocked
}: {
    days: number;
    icon: string;
    date?: string;
    unlocked: boolean;
}) => (
    <View style={[styles.streakBadge, !unlocked && styles.badgeLocked]}>
        <View style={[
            styles.streakIconContainer,
            { backgroundColor: unlocked ? '#FFF5E6' : '#E0E0E0' }
        ]}>
            <Text style={styles.streakIcon}>{unlocked ? icon : '🔒'}</Text>
        </View>
        <View style={styles.streakInfo}>
            <Text style={[styles.streakLabel, !unlocked && styles.textLocked]}>
                {days}-Day Streak
            </Text>
            {date && unlocked && (
                <Text style={styles.streakDate}>{date}</Text>
            )}
        </View>
    </View>
);

// Knowledge Badge Component
const KnowledgeBadge = ({
    icon,
    label,
    sublabel,
    unlocked,
    color = '#FF9800'
}: {
    icon: string;
    label: string;
    sublabel?: string;
    unlocked: boolean;
    color?: string;
}) => (
    <View style={[styles.knowledgeBadge, !unlocked && styles.badgeLocked]}>
        <View style={[
            styles.knowledgeIconContainer,
            { backgroundColor: unlocked ? color + '20' : '#E0E0E0' }
        ]}>
            <Text style={styles.knowledgeIcon}>{unlocked ? icon : '🔒'}</Text>
        </View>
        <Text style={[styles.knowledgeLabel, !unlocked && styles.textLocked]}>
            {label}
        </Text>
        {sublabel && (
            <Text style={styles.knowledgeSublabel}>{sublabel}</Text>
        )}
    </View>
);

export default function TrophyRoomScreen() {
    const navigation = useNavigation();
    const { user } = useUserStore();
    const { achievements, isLoading } = useAchievementsWithStatus();

    // Mock milestone data (should come from achievements in real app)
    const milestones = [
        { icon: '⭐', label: '500 XP Earned', unlocked: (user?.xp || 0) >= 500, color: '#FFD700', date: 'May 15' },
        { icon: '🎓', label: 'World 5 Complete', unlocked: false, color: '#4CAF50', date: 'May 10' },
    ];

    const streakBadges = [
        { days: 10, icon: '🔥', unlocked: (user?.streak || 0) >= 10, date: 'May 19' },
        { days: 30, icon: '🏆', unlocked: (user?.streak || 0) >= 30, date: 'May 12' },
    ];

    const knowledgeBadges = [
        { icon: '🦊', label: 'Quiz Whiz', sublabel: 'May 15', unlocked: true, color: '#FF5722' },
        { icon: '🔓', label: 'Unlock at World 15', sublabel: '', unlocked: false, color: '#9E9E9E' },
    ];

    // Additional locked badges for display
    const lockedMilestones = [
        { icon: '🚀', label: 'Unlock at World 15', unlocked: false, color: '#9E9E9E' },
        { icon: '💎', label: 'Unlock at World 15', unlocked: false, color: '#9E9E9E' },
    ];

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#5B9BD5" />
                    <Text style={styles.loadingText}>Loading trophies...</Text>
                </View>
            </SafeAreaView>
        );
    }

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
                <Text style={styles.headerTitle}>Your Trophies & Badges</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Milestones Section */}
                <Section title="Milestones">
                    <View style={styles.badgeGrid}>
                        {milestones.map((milestone, index) => (
                            <MilestoneBadge
                                key={index}
                                icon={milestone.icon}
                                label={milestone.label}
                                date={milestone.date}
                                unlocked={milestone.unlocked}
                                color={milestone.color}
                            />
                        ))}
                    </View>
                </Section>

                {/* Streaks Section */}
                <Section title="Streaks">
                    <View style={styles.streakGrid}>
                        {streakBadges.map((badge, index) => (
                            <StreakBadge
                                key={index}
                                days={badge.days}
                                icon={badge.icon}
                                date={badge.date}
                                unlocked={badge.unlocked}
                            />
                        ))}
                    </View>
                </Section>

                {/* Knowledge Section */}
                <Section title="Knowledge">
                    <View style={styles.badgeGrid}>
                        {knowledgeBadges.map((badge, index) => (
                            <KnowledgeBadge
                                key={index}
                                icon={badge.icon}
                                label={badge.label}
                                sublabel={badge.sublabel}
                                unlocked={badge.unlocked}
                                color={badge.color}
                            />
                        ))}
                        {lockedMilestones.map((badge, index) => (
                            <KnowledgeBadge
                                key={`locked-${index}`}
                                icon={badge.icon}
                                label={badge.label}
                                unlocked={badge.unlocked}
                                color={badge.color}
                            />
                        ))}
                    </View>
                </Section>

                {/* Actual achievements from database */}
                {achievements && achievements.length > 0 && (
                    <Section title="Achievements">
                        <View style={styles.badgeGrid}>
                            {achievements.slice(0, 6).map((achievement: any, index: number) => (
                                <MilestoneBadge
                                    key={achievement.id || index}
                                    icon={achievement.icon || '🏆'}
                                    label={achievement.name}
                                    unlocked={achievement.unlocked}
                                    color={achievement.unlocked ? '#4CAF50' : '#9E9E9E'}
                                />
                            ))}
                        </View>
                    </Section>
                )}

                {/* Final Certificate Teaser */}
                <View style={styles.certificateTeaser}>
                    <View style={styles.certificateLogo}>
                        <Text style={styles.logoIcon}>🦊</Text>
                        <Text style={styles.logoText}>FundWise</Text>
                    </View>
                    <Text style={styles.certificateTitle}>Mutual Fund Master</Text>
                    <View style={styles.certificateMascot}>
                        <Text style={styles.mascotEmoji}>🦊</Text>
                    </View>
                    <Text style={styles.certificateDescription}>
                        Complete all 30 worlds to unlock your final certificate.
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
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        color: '#7D7D7D',
        fontSize: 14,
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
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
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    sectionContent: {
        // Content styles
    },
    badgeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    milestoneBadge: {
        width: (width - 64) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    badgeLocked: {
        opacity: 0.6,
    },
    badgeIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    badgeIcon: {
        fontSize: 28,
    },
    iconLocked: {
        opacity: 0.5,
    },
    badgeLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A1A1A',
        textAlign: 'center',
    },
    textLocked: {
        color: '#9E9E9E',
    },
    badgeDate: {
        fontSize: 10,
        color: '#7D7D7D',
        marginTop: 4,
    },
    streakGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    streakBadge: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    streakIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    streakIcon: {
        fontSize: 24,
    },
    streakInfo: {
        flex: 1,
    },
    streakLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    streakDate: {
        fontSize: 11,
        color: '#7D7D7D',
        marginTop: 2,
    },
    knowledgeBadge: {
        width: (width - 64) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    knowledgeIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    knowledgeIcon: {
        fontSize: 26,
    },
    knowledgeLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A1A1A',
        textAlign: 'center',
    },
    knowledgeSublabel: {
        fontSize: 10,
        color: '#7D7D7D',
        marginTop: 2,
    },
    certificateTeaser: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
    },
    certificateLogo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    logoIcon: {
        fontSize: 20,
        marginRight: 6,
    },
    logoText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#5B9BD5',
    },
    certificateTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    certificateMascot: {
        marginBottom: 16,
    },
    mascotEmoji: {
        fontSize: 64,
    },
    certificateDescription: {
        fontSize: 13,
        color: '#7D7D7D',
        textAlign: 'center',
    },
});
