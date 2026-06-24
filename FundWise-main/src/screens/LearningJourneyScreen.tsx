import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useWorlds } from '../hooks/useLearning';
import { useUserStore } from '../store/userStore';

// Learning Stats Card
const StatsCard = ({ totalTime, avgDailyTime }: { totalTime: string; avgDailyTime: string }) => (
    <View style={styles.statsCard}>
        <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Time Spent:</Text>
            <Text style={styles.statValue}>{totalTime}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
            <Text style={styles.statLabel}>Average Daily Learning:</Text>
            <Text style={styles.statValue}>{avgDailyTime}</Text>
        </View>
    </View>
);

// World Item Component
const WorldItem = ({
    world,
    index,
    onPress
}: {
    world: any;
    index: number;
    onPress: () => void;
}) => {
    const isCompleted = world.levels_completed === world.total_levels && world.total_levels > 0;
    const isInProgress = world.levels_completed > 0 && !isCompleted;
    const isLocked = !world.is_unlocked;

    // Calculate progress percentage
    const progressPercent = world.total_levels > 0
        ? Math.round((world.levels_completed / world.total_levels) * 100)
        : 0;

    return (
        <TouchableOpacity
            style={[
                styles.worldItem,
                isLocked && styles.worldItemLocked
            ]}
            onPress={onPress}
            disabled={isLocked}
        >
            <View style={[
                styles.worldStatusIcon,
                isCompleted && styles.statusCompleted,
                isInProgress && styles.statusInProgress,
                isLocked && styles.statusLocked,
            ]}>
                {isCompleted ? (
                    <Text style={styles.checkIcon}>✓</Text>
                ) : isLocked ? (
                    <Text style={styles.lockIcon}>🔒</Text>
                ) : (
                    <Text style={styles.worldNumber}>{index + 1}</Text>
                )}
            </View>

            <View style={styles.worldInfo}>
                <Text style={[styles.worldTitle, isLocked && styles.textLocked]}>
                    World {index + 1}: {world.display_name}
                </Text>
                {isInProgress && (
                    <Text style={styles.progressText}>{progressPercent}% Complete</Text>
                )}
            </View>

            {!isLocked && (
                <Text style={styles.chevron}>›</Text>
            )}
        </TouchableOpacity>
    );
};

export default function LearningJourneyScreen() {
    const navigation = useNavigation();
    const { user } = useUserStore();
    const { worlds, loading, error } = useWorlds();

    // Calculate total learning time (mock data for now)
    const totalTimeMinutes = (user?.xp || 0) * 0.5; // Rough estimate
    const totalHours = Math.floor(totalTimeMinutes / 60);
    const totalMins = Math.round(totalTimeMinutes % 60);
    const totalTimeStr = `${totalHours}h ${totalMins}m`;

    // Average daily time (mock)
    const avgDaily = Math.round(totalTimeMinutes / Math.max(user?.streak || 1, 1));
    const avgDailyStr = `${avgDaily} min`;

    const handleWorldPress = (world: any) => {
        navigation.navigate('Levels', {
            worldId: world.id,
            worldName: world.display_name,
            worldColor: world.color || '#5B9BD5',
        });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#5B9BD5" />
                    <Text style={styles.loadingText}>Loading your journey...</Text>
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
                <Text style={styles.headerTitle}>Your Learning Path</Text>
                <View style={styles.headerSpacer} />
            </View>

            {/* Stats Card */}
            <StatsCard totalTime={totalTimeStr} avgDailyTime={avgDailyStr} />

            {/* Worlds List */}
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Connection line */}
                <View style={styles.connectionLine} />

                {worlds.map((world, index) => (
                    <WorldItem
                        key={world.id}
                        world={world}
                        index={index}
                        onPress={() => handleWorldPress(world)}
                    />
                ))}

                {/* Show more worlds placeholder */}
                {worlds.length < 11 && (
                    <>
                        {Array.from({ length: 11 - worlds.length }, (_, i) => (
                            <View key={`placeholder-${i}`} style={[styles.worldItem, styles.worldItemLocked]}>
                                <View style={[styles.worldStatusIcon, styles.statusLocked]}>
                                    <Text style={styles.lockIcon}>🔒</Text>
                                </View>
                                <View style={styles.worldInfo}>
                                    <Text style={[styles.worldTitle, styles.textLocked]}>
                                        World {worlds.length + i + 1}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </>
                )}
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
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    headerSpacer: {
        width: 40,
    },
    statsCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        color: '#7D7D7D',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#5B9BD5',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#E0E0E0',
        marginHorizontal: 16,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
        position: 'relative',
    },
    connectionLine: {
        position: 'absolute',
        left: 40,
        top: 30,
        bottom: 30,
        width: 3,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
        zIndex: 0,
    },
    worldItem: {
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
        zIndex: 1,
    },
    worldItemLocked: {
        opacity: 0.6,
    },
    worldStatusIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
        backgroundColor: '#E8F5E9',
    },
    statusCompleted: {
        backgroundColor: '#4CAF50',
    },
    statusInProgress: {
        backgroundColor: '#FFE082',
    },
    statusLocked: {
        backgroundColor: '#E0E0E0',
    },
    checkIcon: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    lockIcon: {
        fontSize: 16,
    },
    worldNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    worldInfo: {
        flex: 1,
    },
    worldTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    textLocked: {
        color: '#9E9E9E',
    },
    progressText: {
        fontSize: 12,
        color: '#FFA000',
        marginTop: 2,
    },
    chevron: {
        fontSize: 24,
        color: '#BDBDBD',
        fontWeight: '300',
    },
});
