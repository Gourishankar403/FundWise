import React, { useState, useCallback, useMemo } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
    Alert,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import BottomNav from '../components/BottomNav';
import PortfolioChart from '../components/PortfolioChart';
import { useVirtualPortfolio, useResetPortfolio } from '../hooks/useVirtualPortfolio';
import { usePortfolioHistory, PortfolioHistoryRange } from '../hooks/usePortfolioHistory';
import type { VirtualPortfolioHolding } from '../types';

// ──────────────────────────────────
// Theme
// ──────────────────────────────────
const C = {
    primary: '#7BCB9B',
    primaryDark: '#5BA87A',
    ink: '#0B1014',
    inkSoft: '#1A1F25',
    bg: '#F6F8FA',
    card: '#FFFFFF',
    text: '#0F1419',
    textSec: '#5B6473',
    textMut: '#9AA3B0',
    border: '#EEF1F4',
    borderSoft: '#F2F4F7',
    green: '#10B981',
    red: '#EF4444',
    amber: '#F59E0B',
    greenBg: '#ECFDF5',
    redBg: '#FEF2F2',
    amberBg: '#FFFBEB',
};

// ──────────────────────────────────
// Helpers
// ──────────────────────────────────
const fmt = (n: number): string => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(2)} K`;
    return `₹${n.toFixed(2)}`;
};

const fmtFull = (n: number): string => `₹${Math.round(n).toLocaleString('en-IN')}`;

const fmtPct = (p: number): string => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`;

const getCategoryColor = (cat?: string): { bg: string; fg: string; icon: string } => {
    const c = (cat || '').toLowerCase();
    if (c.includes('large')) return { bg: '#EFF6FF', fg: '#2563EB', icon: 'chart-areaspline' };
    if (c.includes('mid')) return { bg: '#FEF3C7', fg: '#B45309', icon: 'chart-bar' };
    if (c.includes('small')) return { bg: '#FCE7F3', fg: '#BE185D', icon: 'chart-scatter-plot' };
    if (c.includes('flexi')) return { bg: '#EDE9FE', fg: '#6D28D9', icon: 'chart-timeline-variant-shimmer' };
    if (c.includes('index')) return { bg: '#E0F2FE', fg: '#0369A1', icon: 'chart-line' };
    if (c.includes('elss') || c.includes('tax')) return { bg: '#DCFCE7', fg: '#15803D', icon: 'leaf' };
    if (c.includes('debt') || c.includes('liquid')) return { bg: '#F3F4F6', fg: '#374151', icon: 'shield-check-outline' };
    return { bg: C.greenBg, fg: C.primaryDark, icon: 'chart-line' };
};

const RANGES: { label: PortfolioHistoryRange }[] = [
    { label: '1M' }, { label: '3M' }, { label: '6M' }, { label: '1Y' }, { label: 'ALL' },
];

// ──────────────────────────────────
// Portfolio Hero Card
// ──────────────────────────────────
interface HeroProps {
    totalValue: number;
    investedAmount: number;
    profitLoss: number;
    profitLossPercent: number;
    cashBalance: number;
}

const PortfolioHero: React.FC<HeroProps> = ({
    totalValue, investedAmount, profitLoss, profitLossPercent, cashBalance,
}) => {
    const isProfit = profitLoss >= 0;
    const hasInvestment = investedAmount > 0;

    return (
        <Animated.View entering={FadeInDown.duration(450)}>
            <LinearGradient
                colors={[C.ink, '#161C22', '#1F262E']}
                style={s.hero}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={s.heroTopRow}>
                    <View style={s.heroBadge}>
                        <MaterialCommunityIcons name="gamepad-variant-outline" size={12} color={C.primary} />
                        <Text style={s.heroBadgeText}>Virtual Portfolio</Text>
                    </View>
                </View>

                <Text style={s.heroLabel}>Total Value</Text>
                <Text style={s.heroValue}>{fmtFull(totalValue + cashBalance)}</Text>

                {hasInvestment && (
                    <View style={[s.heroPL, isProfit ? s.heroPLProfit : s.heroPLLoss]}>
                        <MaterialCommunityIcons
                            name={isProfit ? 'trending-up' : 'trending-down'}
                            size={14}
                            color={isProfit ? C.green : C.red}
                        />
                        <Text style={[s.heroPLText, { color: isProfit ? C.green : C.red }]}>
                            {fmt(Math.abs(profitLoss))} ({fmtPct(profitLossPercent)})
                        </Text>
                        <Text style={s.heroPLSub}>all time</Text>
                    </View>
                )}

                <View style={s.heroDivider} />

                <View style={s.heroStats}>
                    <View style={s.heroStat}>
                        <Text style={s.heroStatLabel}>Invested</Text>
                        <Text style={s.heroStatValue}>{fmt(investedAmount)}</Text>
                    </View>
                    <View style={s.heroStatDivider} />
                    <View style={s.heroStat}>
                        <Text style={s.heroStatLabel}>Current</Text>
                        <Text style={s.heroStatValue}>{fmt(totalValue)}</Text>
                    </View>
                    <View style={s.heroStatDivider} />
                    <View style={s.heroStat}>
                        <Text style={s.heroStatLabel}>Cash</Text>
                        <Text style={[s.heroStatValue, { color: '#FFD27A' }]}>{fmt(cashBalance)}</Text>
                    </View>
                </View>
            </LinearGradient>
        </Animated.View>
    );
};

// ──────────────────────────────────
// Range Chips
// ──────────────────────────────────
interface RangeChipsProps {
    selected: PortfolioHistoryRange;
    onSelect: (r: PortfolioHistoryRange) => void;
}

const RangeChips: React.FC<RangeChipsProps> = ({ selected, onSelect }) => (
    <View style={s.rangeRow}>
        {RANGES.map(r => (
            <TouchableOpacity
                key={r.label}
                style={[s.rangeBtn, selected === r.label && s.rangeBtnActive]}
                onPress={() => onSelect(r.label)}
                activeOpacity={0.7}
            >
                <Text style={[s.rangeTxt, selected === r.label && s.rangeTxtActive]}>{r.label}</Text>
            </TouchableOpacity>
        ))}
    </View>
);

// ──────────────────────────────────
// Allocation Bar
// ──────────────────────────────────
interface AllocationProps { holdings: VirtualPortfolioHolding[]; }

const ALLOCATION_COLORS = ['#2563EB', '#10B981', '#F59E0B', '#BE185D', '#6D28D9', '#0369A1', '#EF4444'];

const AllocationBar: React.FC<AllocationProps> = ({ holdings }) => {
    const segments = useMemo(() => {
        const total = holdings.reduce((sum, h) => sum + h.currentValue, 0);
        if (total === 0) return [];
        // Group by category
        const byCat = new Map<string, number>();
        for (const h of holdings) {
            const cat = h.schemeCategory || 'Other';
            byCat.set(cat, (byCat.get(cat) || 0) + h.currentValue);
        }
        const arr = Array.from(byCat.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([cat, val], i) => ({
                cat,
                pct: (val / total) * 100,
                color: ALLOCATION_COLORS[i % ALLOCATION_COLORS.length],
            }));
        return arr;
    }, [holdings]);

    if (segments.length === 0) return null;

    return (
        <View style={s.allocCard}>
            <View style={s.allocHeader}>
                <MaterialCommunityIcons name="chart-donut" size={15} color={C.text} />
                <Text style={s.allocTitle}>Allocation</Text>
            </View>
            <View style={s.allocBar}>
                {segments.map((seg, i) => (
                    <View
                        key={seg.cat}
                        style={{
                            width: `${seg.pct}%`,
                            backgroundColor: seg.color,
                            height: '100%',
                            borderTopLeftRadius: i === 0 ? 6 : 0,
                            borderBottomLeftRadius: i === 0 ? 6 : 0,
                            borderTopRightRadius: i === segments.length - 1 ? 6 : 0,
                            borderBottomRightRadius: i === segments.length - 1 ? 6 : 0,
                        }}
                    />
                ))}
            </View>
            <View style={s.allocLegend}>
                {segments.slice(0, 4).map(seg => (
                    <View key={seg.cat} style={s.allocLegendItem}>
                        <View style={[s.allocDot, { backgroundColor: seg.color }]} />
                        <Text style={s.allocLegendLabel} numberOfLines={1}>{seg.cat}</Text>
                        <Text style={s.allocLegendPct}>{seg.pct.toFixed(0)}%</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

// ──────────────────────────────────
// Holding Row (refined)
// ──────────────────────────────────
interface HoldingProps {
    holding: VirtualPortfolioHolding;
    index: number;
    onPress: () => void;
}

const HoldingRow: React.FC<HoldingProps> = ({ holding, index, onPress }) => {
    const isProfit = holding.profitLoss >= 0;
    const palette = getCategoryColor(holding.schemeCategory);

    return (
        <Animated.View entering={FadeInDown.delay(150 + index * 60).duration(380)}>
            <TouchableOpacity style={s.holdCard} onPress={onPress} activeOpacity={0.7}>
                <View style={s.holdLeft}>
                    <View style={[s.holdIcon, { backgroundColor: palette.bg }]}>
                        <MaterialCommunityIcons name={palette.icon as any} size={20} color={palette.fg} />
                    </View>
                    <View style={s.holdInfo}>
                        <Text style={s.holdName} numberOfLines={1}>{holding.schemeName}</Text>
                        <View style={s.holdMetaRow}>
                            <Text style={[s.holdCategoryText, { color: palette.fg }]}>
                                {holding.schemeCategory}
                            </Text>
                            <Text style={s.holdMetaDot}>·</Text>
                            <Text style={s.holdMetaText}>
                                {holding.units.toFixed(2)} units
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={s.holdRight}>
                    <Text style={s.holdValue}>{fmt(holding.currentValue)}</Text>
                    <View style={[s.holdPLPill, isProfit ? s.profitPill : s.lossPill]}>
                        <MaterialCommunityIcons
                            name={isProfit ? 'arrow-top-right' : 'arrow-bottom-right'}
                            size={10}
                            color={isProfit ? C.green : C.red}
                        />
                        <Text style={[s.holdPLText, { color: isProfit ? C.green : C.red }]}>
                            {fmtPct(holding.profitLossPercent)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

// ──────────────────────────────────
// Empty State
// ──────────────────────────────────
const EmptyState: React.FC<{ onAdd: () => void }> = ({ onAdd }) => (
    <Animated.View entering={FadeIn.delay(200).duration(500)} style={s.empty}>
        <View style={s.emptyIcon}>
            <MaterialCommunityIcons name="chart-box-plus-outline" size={44} color={C.primary} />
        </View>
        <Text style={s.emptyTitle}>Start your investment journey</Text>
        <Text style={s.emptyDesc}>
            You have ₹10,00,000 virtual cash. Pick your first fund and watch how it performs.
        </Text>
        <TouchableOpacity style={s.emptyBtn} onPress={onAdd} activeOpacity={0.8}>
            <LinearGradient
                colors={[C.primary, C.primaryDark]}
                style={s.emptyBtnGrad}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            >
                <MaterialCommunityIcons name="plus" size={20} color="#FFF" />
                <Text style={s.emptyBtnText}>Add your first fund</Text>
            </LinearGradient>
        </TouchableOpacity>
    </Animated.View>
);

// ──────────────────────────────────
// SCREEN
// ──────────────────────────────────
export default function VirtualPortfolioScreen() {
    const navigation = useNavigation();
    const { portfolio, isLoading, refreshPortfolio } = useVirtualPortfolio();
    const resetPortfolio = useResetPortfolio();
    const [refreshing, setRefreshing] = useState(false);
    const [range, setRange] = useState<PortfolioHistoryRange>('3M');

    const holdings = portfolio?.holdings || [];
    const hasHoldings = holdings.length > 0;

    const { data: history = [], isFetching: historyLoading } = usePortfolioHistory(holdings, range);

    useFocusEffect(useCallback(() => { refreshPortfolio(); }, [refreshPortfolio]));

    const handleRefresh = async () => {
        setRefreshing(true);
        await refreshPortfolio();
        setRefreshing(false);
    };

    const handleAdd = () => navigation.navigate('AddFund' as never);

    const handleHoldingPress = (h: VirtualPortfolioHolding) => {
        navigation.navigate('FundDetail' as never, {
            fundId: h.id,
            fundName: h.schemeName,
            schemeCode: h.schemeCode,
        } as never);
    };

    const handleReset = () => {
        Alert.alert(
            'Reset Portfolio',
            'This will delete all holdings and reset cash to ₹10,00,000. Cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset', style: 'destructive',
                    onPress: async () => {
                        await resetPortfolio.mutateAsync();
                        Alert.alert('Success', 'Portfolio has been reset.');
                    },
                },
            ]
        );
    };

    // Range-period return (computed from history series for header pill)
    const rangeReturn = useMemo(() => {
        if (history.length < 2) return null;
        const first = history[0].value;
        const last = history[history.length - 1].value;
        if (first <= 0) return null;
        const change = last - first;
        const pct = (change / first) * 100;
        return { change, pct };
    }, [history]);

    if (isLoading && !portfolio) {
        return (
            <SafeAreaView style={s.container}>
                <View style={s.loading}>
                    <ActivityIndicator size="large" color={C.primary} />
                    <Text style={s.loadingTxt}>Loading your portfolio...</Text>
                </View>
                <BottomNav active="VirtualPortfolio" />
            </SafeAreaView>
        );
    }

    const isProfit = (portfolio?.totalProfitLoss ?? 0) >= 0;

    return (
        <SafeAreaView style={s.container}>
            <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

            {/* Header */}
            <View style={s.header}>
                <View>
                    <Text style={s.headerKicker}>Welcome back</Text>
                    <Text style={s.headerTitle}>Portfolio</Text>
                </View>
                <View style={s.headerActions}>
                    {hasHoldings && (
                        <TouchableOpacity style={s.iconBtn} onPress={handleReset} activeOpacity={0.7}>
                            <MaterialCommunityIcons name="restore" size={20} color={C.textSec} />
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity style={s.iconBtnDark} onPress={handleAdd} activeOpacity={0.7}>
                        <MaterialCommunityIcons name="plus" size={22} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                style={s.scroll}
                contentContainerStyle={s.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor={C.primary}
                    />
                }
            >
                <PortfolioHero
                    totalValue={portfolio?.currentValue || 0}
                    investedAmount={portfolio?.totalInvested || 0}
                    profitLoss={portfolio?.totalProfitLoss || 0}
                    profitLossPercent={portfolio?.totalProfitLossPercent || 0}
                    cashBalance={portfolio?.cashBalance || 1000000}
                />

                {/* Chart card */}
                {hasHoldings && (
                    <Animated.View entering={FadeInDown.delay(80).duration(420)} style={s.chartCard}>
                        <View style={s.chartTopRow}>
                            <View style={s.chartTitleRow}>
                                <MaterialCommunityIcons name="chart-line" size={15} color={C.text} />
                                <Text style={s.chartTitle}>Performance</Text>
                            </View>
                            {rangeReturn && (
                                <View style={[s.returnPill, rangeReturn.pct >= 0 ? s.profitPill : s.lossPill]}>
                                    <MaterialCommunityIcons
                                        name={rangeReturn.pct >= 0 ? 'trending-up' : 'trending-down'}
                                        size={11}
                                        color={rangeReturn.pct >= 0 ? C.green : C.red}
                                    />
                                    <Text style={[s.returnPillText, { color: rangeReturn.pct >= 0 ? C.green : C.red }]}>
                                        {fmtPct(rangeReturn.pct)}
                                    </Text>
                                </View>
                            )}
                        </View>

                        {historyLoading && history.length === 0 ? (
                            <View style={s.chartLoading}>
                                <ActivityIndicator size="small" color={C.primary} />
                                <Text style={s.chartLoadingTxt}>Building your chart...</Text>
                            </View>
                        ) : (
                            <PortfolioChart
                                data={history}
                                height={210}
                                isProfit={isProfit}
                                investedAmount={portfolio?.totalInvested}
                            />
                        )}

                        <RangeChips selected={range} onSelect={setRange} />

                        <Text style={s.chartHint}>
                            <MaterialCommunityIcons name="gesture-tap-hold" size={11} color={C.textMut} />
                            {'  '}Drag across the chart to see each day's value
                        </Text>
                    </Animated.View>
                )}

                {/* Allocation */}
                {hasHoldings && <AllocationBar holdings={holdings} />}

                {/* Holdings */}
                <View style={s.holdingsSection}>
                    <View style={s.sectionHeader}>
                        <View style={s.sectionTitleRow}>
                            <MaterialCommunityIcons name="briefcase-outline" size={16} color={C.text} />
                            <Text style={s.sectionTitle}>Holdings</Text>
                        </View>
                        {hasHoldings && (
                            <Text style={s.sectionCount}>{holdings.length} fund{holdings.length === 1 ? '' : 's'}</Text>
                        )}
                    </View>

                    {hasHoldings ? (
                        holdings.map((h, i) => (
                            <HoldingRow
                                key={h.id}
                                holding={h}
                                index={i}
                                onPress={() => handleHoldingPress(h)}
                            />
                        ))
                    ) : (
                        <EmptyState onAdd={handleAdd} />
                    )}
                </View>

                {hasHoldings && (
                    <Animated.View entering={FadeInDown.delay(250).duration(400)}>
                        <TouchableOpacity style={s.addMore} onPress={handleAdd} activeOpacity={0.8}>
                            <MaterialCommunityIcons name="plus-circle-outline" size={20} color={C.primary} />
                            <Text style={s.addMoreText}>Add more funds</Text>
                        </TouchableOpacity>
                    </Animated.View>
                )}

                <View style={s.disclaimer}>
                    <MaterialCommunityIcons name="information-outline" size={13} color={C.textMut} />
                    <Text style={s.disclaimerTxt}>
                        Virtual portfolio for learning. NAVs come from real markets, refreshed daily — no real money involved.
                    </Text>
                </View>
                <View style={{ height: 24 }} />
            </ScrollView>

            <BottomNav active="VirtualPortfolio" />
        </SafeAreaView>
    );
}

// ──────────────────────────────────
// Styles
// ──────────────────────────────────
const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#E8F4EC' },
    loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingTxt: { marginTop: 12, color: C.textSec, fontSize: 14 },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingTop: 52,
        paddingBottom: 14,
        paddingHorizontal: 20,
    },
    headerKicker: { fontSize: 12, color: C.textMut, fontWeight: '500', marginBottom: 2 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: C.ink, letterSpacing: -0.5 },
    headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    iconBtn: {
        width: 40, height: 40, borderRadius: 12, backgroundColor: C.card,
        justifyContent: 'center', alignItems: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
    },
    iconBtnDark: {
        width: 40, height: 40, borderRadius: 12, backgroundColor: C.ink,
        justifyContent: 'center', alignItems: 'center',
    },

    scroll: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },

    // Hero card
    hero: {
        borderRadius: 24,
        padding: 22,
        marginBottom: 14,
    },
    heroTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(123,203,155,0.15)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    heroBadgeText: { fontSize: 11, fontWeight: '700', color: C.primary, letterSpacing: 0.3 },
    heroLabel: { fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: '500', marginBottom: 4 },
    heroValue: { fontSize: 34, fontWeight: '800', color: '#FFF', letterSpacing: -0.8, marginBottom: 10 },
    heroPL: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
        gap: 5,
    },
    heroPLProfit: { backgroundColor: 'rgba(16,185,129,0.15)' },
    heroPLLoss: { backgroundColor: 'rgba(239,68,68,0.15)' },
    heroPLText: { fontSize: 13, fontWeight: '700' },
    heroPLSub: { fontSize: 11, color: 'rgba(255,255,255,0.45)', marginLeft: 2 },
    heroDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginVertical: 18 },
    heroStats: { flexDirection: 'row', alignItems: 'center' },
    heroStat: { flex: 1 },
    heroStatLabel: { fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: '500', marginBottom: 4 },
    heroStatValue: { fontSize: 15, fontWeight: '700', color: '#FFF' },
    heroStatDivider: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.08)', marginHorizontal: 4 },

    // Chart card
    chartCard: {
        backgroundColor: C.card,
        borderRadius: 20,
        padding: 16,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
    },
    chartTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    chartTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    chartTitle: { fontSize: 15, fontWeight: '700', color: C.text },
    chartLoading: { height: 210, alignItems: 'center', justifyContent: 'center' },
    chartLoadingTxt: { marginTop: 8, fontSize: 12, color: C.textMut },
    chartHint: {
        textAlign: 'center', fontSize: 11, color: C.textMut,
        marginTop: 10, fontWeight: '500',
    },
    returnPill: {
        flexDirection: 'row', alignItems: 'center', gap: 3,
        paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8,
    },
    returnPillText: { fontSize: 12, fontWeight: '700' },
    profitPill: { backgroundColor: C.greenBg },
    lossPill: { backgroundColor: C.redBg },

    // Range chips
    rangeRow: {
        flexDirection: 'row',
        backgroundColor: C.bg,
        borderRadius: 12,
        padding: 4,
        marginTop: 12,
    },
    rangeBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 9 },
    rangeBtnActive: {
        backgroundColor: C.card,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 1,
    },
    rangeTxt: { fontSize: 12, fontWeight: '700', color: C.textMut, letterSpacing: 0.3 },
    rangeTxtActive: { color: C.text },

    // Allocation
    allocCard: {
        backgroundColor: C.card, borderRadius: 18, padding: 16, marginBottom: 14,
        shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
    },
    allocHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
    allocTitle: { fontSize: 14, fontWeight: '700', color: C.text },
    allocBar: {
        height: 10, borderRadius: 6, flexDirection: 'row',
        backgroundColor: C.border, overflow: 'hidden',
    },
    allocLegend: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, gap: 12 },
    allocLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 5, minWidth: '45%' },
    allocDot: { width: 8, height: 8, borderRadius: 2 },
    allocLegendLabel: { flex: 1, fontSize: 12, color: C.textSec, fontWeight: '500' },
    allocLegendPct: { fontSize: 12, color: C.text, fontWeight: '700' },

    // Holdings section
    holdingsSection: { marginBottom: 10 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 4 },
    sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text },
    sectionCount: { fontSize: 12, color: C.textMut, fontWeight: '600' },

    // Holding card
    holdCard: {
        backgroundColor: C.card, borderRadius: 16, padding: 14, marginBottom: 10,
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03, shadowRadius: 5, elevation: 1,
    },
    holdLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 10 },
    holdIcon: {
        width: 42, height: 42, borderRadius: 12,
        justifyContent: 'center', alignItems: 'center', marginRight: 12,
    },
    holdInfo: { flex: 1 },
    holdName: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 4 },
    holdMetaRow: { flexDirection: 'row', alignItems: 'center' },
    holdCategoryText: { fontSize: 11, fontWeight: '700' },
    holdMetaDot: { fontSize: 11, color: C.textMut, marginHorizontal: 5 },
    holdMetaText: { fontSize: 11, color: C.textMut, fontWeight: '500' },
    holdRight: { alignItems: 'flex-end' },
    holdValue: { fontSize: 15, fontWeight: '700', color: C.text, marginBottom: 4 },
    holdPLPill: {
        flexDirection: 'row', alignItems: 'center', gap: 2,
        paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6,
    },
    holdPLText: { fontSize: 11, fontWeight: '700' },

    // Empty state
    empty: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 20 },
    emptyIcon: {
        width: 88, height: 88, borderRadius: 24, backgroundColor: C.greenBg,
        justifyContent: 'center', alignItems: 'center', marginBottom: 18,
    },
    emptyTitle: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 8, textAlign: 'center' },
    emptyDesc: {
        fontSize: 13, color: C.textSec, textAlign: 'center', lineHeight: 19,
        marginBottom: 22, paddingHorizontal: 8,
    },
    emptyBtn: { borderRadius: 14, overflow: 'hidden' },
    emptyBtnGrad: {
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 13, paddingHorizontal: 24, gap: 8,
    },
    emptyBtnText: { fontSize: 15, fontWeight: '700', color: '#FFF' },

    // Add more button
    addMore: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        backgroundColor: C.card, borderRadius: 14, borderWidth: 1.5,
        borderColor: C.primary, borderStyle: 'dashed',
        paddingVertical: 13, marginBottom: 16, gap: 8,
    },
    addMoreText: { fontSize: 14, fontWeight: '600', color: C.primary },

    // Disclaimer
    disclaimer: { flexDirection: 'row', gap: 6, paddingHorizontal: 4, alignItems: 'flex-start' },
    disclaimerTxt: { flex: 1, fontSize: 12, color: C.textMut, lineHeight: 17 },
});
