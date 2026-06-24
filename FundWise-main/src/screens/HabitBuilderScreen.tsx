import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../store/userStore';

const { width } = Dimensions.get('window');

// Calendar Component
const HabitCalendar = ({ streak, completedDays }: { streak: number; completedDays: number[] }) => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    // Generate calendar grid
    const calendarDays = [];

    // Add empty cells for days before the 1st
    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push({ day: null, completed: false });
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === today.getDate();
        const isPast = day < today.getDate();
        const isCompleted = completedDays.includes(day);

        calendarDays.push({
            day,
            isToday,
            isPast,
            completed: isCompleted
        });
    }

    return (
        <View style={styles.calendarContainer}>
            <Text style={styles.calendarTitle}>
                {monthNames[currentMonth]} {currentYear}
            </Text>

            {/* Day names header */}
            <View style={styles.dayNamesRow}>
                {dayNames.map((name, index) => (
                    <Text key={index} style={styles.dayName}>{name}</Text>
                ))}
            </View>

            {/* Calendar grid */}
            <View style={styles.calendarGrid}>
                {calendarDays.map((item, index) => (
                    <View key={index} style={styles.dayCell}>
                        {item.day && (
                            <View style={[
                                styles.dayCircle,
                                item.completed && styles.dayCompleted,
                                item.isToday && styles.dayToday,
                            ]}>
                                <Text style={[
                                    styles.dayText,
                                    item.completed && styles.dayTextCompleted,
                                    item.isToday && styles.dayTextToday,
                                ]}>
                                    {item.day}
                                </Text>
                            </View>
                        )}
                    </View>
                ))}
            </View>
        </View>
    );
};

// Milestone Item Component
const MilestoneItem = ({
    days,
    icon,
    progress,
    completed
}: {
    days: number;
    icon: string;
    progress: number;
    completed: boolean;
}) => (
    <View style={styles.milestoneItem}>
        <View style={styles.milestoneIcon}>
            <Text style={styles.milestoneEmoji}>{icon}</Text>
        </View>
        <View style={styles.milestoneInfo}>
            <Text style={styles.milestoneLabel}>{days}-Day Streak</Text>
            <View style={styles.milestoneProgress}>
                <View style={[
                    styles.milestoneProgressFill,
                    { width: `${Math.min(progress, 100)}%` },
                    completed && styles.progressCompleted
                ]} />
            </View>
        </View>
        {completed && (
            <Text style={styles.completedCheck}>✓</Text>
        )}
    </View>
);

// Mascot Tip Component
const MascotTip = ({ message }: { message: string }) => (
    <View style={styles.mascotTipContainer}>
        <View style={styles.mascotSmall}>
            <Text style={styles.mascotEmoji}>🦊</Text>
        </View>
        <View style={styles.tipBubble}>
            <Text style={styles.tipText}>{message}</Text>
        </View>
    </View>
);

export default function HabitBuilderScreen() {
    const navigation = useNavigation();
    const { user } = useUserStore();

    const currentStreak = user?.streak || 10;

    // Mock completed days data (in real app, fetch from backend)
    const completedDays = Array.from(
        { length: Math.min(currentStreak, new Date().getDate()) },
        (_, i) => new Date().getDate() - i
    );

    // Milestones
    const milestones = [
        { days: 14, icon: '🔥', completed: currentStreak >= 14 },
        { days: 20, icon: '💪', completed: currentStreak >= 20 },
        { days: 30, icon: '🏆', completed: currentStreak >= 30 },
        { days: 60, icon: '🌟', completed: currentStreak >= 60 },
        { days: 100, icon: '👑', completed: currentStreak >= 100 },
    ];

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
                <View style={styles.headerCenter}>
                    <Text style={styles.logoIcon}>🦊</Text>
                    <Text style={styles.logoText}>FundWise</Text>
                </View>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Main Title */}
                <Text style={styles.pageTitle}>Your Habits</Text>

                {/* Current Streak Card */}
                <View style={styles.streakCard}>
                    <Text style={styles.streakLabel}>Current Streak:</Text>
                    <View style={styles.streakValueContainer}>
                        <Text style={styles.streakValue}>{currentStreak}</Text>
                        <Text style={styles.streakUnit}>Days</Text>
                    </View>
                    <View style={styles.streakFlame}>
                        <Text style={styles.flameEmoji}>🔥</Text>
                    </View>
                </View>

                {/* Calendar */}
                <HabitCalendar streak={currentStreak} completedDays={completedDays} />

                {/* Upcoming Milestones */}
                <View style={styles.milestonesSection}>
                    <Text style={styles.sectionTitle}>Upcoming Milestones</Text>

                    {milestones.filter(m => !m.completed).slice(0, 2).map((milestone, index) => (
                        <MilestoneItem
                            key={index}
                            days={milestone.days}
                            icon={milestone.icon}
                            progress={(currentStreak / milestone.days) * 100}
                            completed={milestone.completed}
                        />
                    ))}
                </View>

                {/* Completed Milestones */}
                {milestones.some(m => m.completed) && (
                    <View style={styles.milestonesSection}>
                        <Text style={styles.sectionTitle}>Completed Milestones</Text>

                        {milestones.filter(m => m.completed).map((milestone, index) => (
                            <MilestoneItem
                                key={index}
                                days={milestone.days}
                                icon={milestone.icon}
                                progress={100}
                                completed={milestone.completed}
                            />
                        ))}
                    </View>
                )}

                {/* Mascot Tip */}
                <MascotTip
                    message="Consistency is key! Even a little bit every day adds up."
                />

                {/* Weekly Activity Summary */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>Weekly Activity</Text>
                    <View style={styles.weeklyBars}>
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => {
                            const today = new Date().getDay();
                            const isActive = index <= today;
                            const height = isActive ? 20 + Math.random() * 40 : 10;

                            return (
                                <View key={index} style={styles.barContainer}>
                                    <View style={[
                                        styles.activityBar,
                                        { height },
                                        isActive && styles.barActive
                                    ]} />
                                    <Text style={styles.barLabel}>{day}</Text>
                                </View>
                            );
                        })}
                    </View>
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
    headerCenter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoIcon: {
        fontSize: 20,
        marginRight: 6,
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5B9BD5',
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
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 20,
    },
    streakCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        position: 'relative',
    },
    streakLabel: {
        fontSize: 14,
        color: '#7D7D7D',
        marginBottom: 8,
    },
    streakValueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    streakValue: {
        fontSize: 56,
        fontWeight: 'bold',
        color: '#5B9BD5',
    },
    streakUnit: {
        fontSize: 24,
        fontWeight: '600',
        color: '#5B9BD5',
        marginLeft: 8,
    },
    streakFlame: {
        position: 'absolute',
        top: 16,
        right: 16,
    },
    flameEmoji: {
        fontSize: 32,
    },
    calendarContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    calendarTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 16,
    },
    dayNamesRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 12,
    },
    dayName: {
        width: (width - 80) / 7,
        textAlign: 'center',
        fontSize: 12,
        fontWeight: '600',
        color: '#7D7D7D',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayCell: {
        width: (width - 80) / 7,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayCompleted: {
        backgroundColor: '#5B9BD5',
    },
    dayToday: {
        borderWidth: 2,
        borderColor: '#5B9BD5',
    },
    dayText: {
        fontSize: 14,
        color: '#1A1A1A',
    },
    dayTextCompleted: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    dayTextToday: {
        color: '#5B9BD5',
        fontWeight: 'bold',
    },
    milestonesSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    milestoneItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    milestoneIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFF5E6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    milestoneEmoji: {
        fontSize: 22,
    },
    milestoneInfo: {
        flex: 1,
    },
    milestoneLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    milestoneProgress: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    milestoneProgressFill: {
        height: '100%',
        backgroundColor: '#5B9BD5',
        borderRadius: 4,
    },
    progressCompleted: {
        backgroundColor: '#4CAF50',
    },
    completedCheck: {
        fontSize: 20,
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    mascotTipContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        borderRadius: 20,
        padding: 16,
        marginBottom: 20,
    },
    mascotSmall: {
        marginRight: 12,
    },
    mascotEmoji: {
        fontSize: 40,
    },
    tipBubble: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
    },
    tipText: {
        fontSize: 13,
        color: '#4CAF50',
        fontWeight: '500',
        lineHeight: 20,
    },
    summaryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    summaryTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 16,
        textAlign: 'center',
    },
    weeklyBars: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 80,
    },
    barContainer: {
        alignItems: 'center',
    },
    activityBar: {
        width: 24,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginBottom: 8,
    },
    barActive: {
        backgroundColor: '#5B9BD5',
    },
    barLabel: {
        fontSize: 11,
        color: '#7D7D7D',
        fontWeight: '600',
    },
});
