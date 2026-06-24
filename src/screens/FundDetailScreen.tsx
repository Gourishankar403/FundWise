import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
    Alert,
    Dimensions,
    Modal,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { LineChart as RNLineChart } from 'react-native-chart-kit';
import {
    useNAVHistory,
    useMutualFundDetails,
    useVirtualPortfolio,
    useBuyMutualFund,
    useSellMutualFund,
} from '../hooks/useVirtualPortfolio';
import { useLatestNews } from '../hooks/useNews';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

type FundDetailRouteProp = RouteProp<RootStackParamList, 'FundDetail'>;

// Theme
const C = {
    primary: '#7BCB9B',
    primaryDark: '#5BA87A',
    dark: '#111315',
    bg: '#F4F6F8',
    card: '#FFFFFF',
    text: '#111315',
    textSec: '#6B7280',
    textMut: '#9CA3AF',
    border: '#E5E7EB',
    green: '#10B981',
    red: '#EF4444',
    orange: '#F59E0B',
    greenBg: '#ECFDF5',
    redBg: '#FEF2F2',
    orangeBg: '#FFFBEB',
};

const fmt = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(2)} K`;
    return `₹${n.toFixed(2)}`;
};
const fmtPct = (p: number) => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`;

// ──────────────────────────────────
// Tab Button
// ──────────────────────────────────
const TabBar = ({ active, onSelect }: { active: string; onSelect: (t: string) => void }) => {
    const tabs = ['Overview', 'News', 'Technicals'];
    return (
        <View style={s.tabBar}>
            {tabs.map(t => (
                <TouchableOpacity
                    key={t}
                    style={[s.tab, active === t && s.tabActive]}
                    onPress={() => onSelect(t)}
                >
                    <Text style={[s.tabText, active === t && s.tabTextActive]}>{t}</Text>
                    {active === t && <View style={s.tabIndicator} />}
                </TouchableOpacity>
            ))}
        </View>
    );
};

// ──────────────────────────────────
// Time Range Selector
// ──────────────────────────────────
const TimeRange = ({ selected, onSelect }: { selected: number; onSelect: (d: number) => void }) => {
    const r = [
        { d: 7, l: '1W' }, { d: 30, l: '1M' }, { d: 90, l: '3M' },
        { d: 180, l: '6M' }, { d: 365, l: '1Y' },
    ];
    return (
        <View style={s.rangeRow}>
            {r.map(x => (
                <TouchableOpacity
                    key={x.d}
                    style={[s.rangeBtn, selected === x.d && s.rangeBtnActive]}
                    onPress={() => onSelect(x.d)}
                >
                    <Text style={[s.rangeTxt, selected === x.d && s.rangeTxtActive]}>{x.l}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

// ──────────────────────────────────
// Transaction Modal
// ──────────────────────────────────
const TxModal = ({
    visible, type, holding, cashBalance, currentNAV, onClose, onConfirm, isLoading,
}: {
    visible: boolean; type: 'BUY' | 'SELL'; holding: any; cashBalance: number;
    currentNAV: number; onClose: () => void; onConfirm: (v: number) => void; isLoading: boolean;
}) => {
    const [amount, setAmount] = useState('');
    const isBuy = type === 'BUY';
    const max = isBuy ? cashBalance : holding?.currentValue || 0;

    const handleConfirm = () => {
        const v = parseFloat(amount);
        if (isNaN(v) || v <= 0) { Alert.alert('Invalid', 'Enter a valid amount'); return; }
        if (v > max) { Alert.alert('Insufficient', isBuy ? 'Not enough cash' : 'Not enough units'); return; }
        if (isBuy && v < 100) { Alert.alert('Minimum', 'Minimum is ₹100'); return; }
        onConfirm(v);
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={s.modalOverlay}>
                <View style={s.modalContent}>
                    <View style={s.modalHeader}>
                        <MaterialCommunityIcons
                            name={isBuy ? 'arrow-up-circle' : 'arrow-down-circle'}
                            size={28} color={isBuy ? C.green : C.red}
                        />
                        <Text style={s.modalTitle}>{isBuy ? 'Invest More' : 'Redeem Units'}</Text>
                    </View>
                    <View style={s.modalInputRow}>
                        <Text style={s.modalCur}>₹</Text>
                        <TextInput
                            style={s.modalInput}
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="numeric"
                            placeholder={isBuy ? 'Enter amount' : 'Enter value'}
                            placeholderTextColor={C.textMut}
                            autoFocus
                        />
                    </View>
                    <View style={s.modalAvailRow}>
                        <MaterialCommunityIcons name="wallet-outline" size={14} color={C.green} />
                        <Text style={s.modalAvail}>Available: {fmt(max)}</Text>
                    </View>
                    {amount && parseFloat(amount) > 0 && currentNAV > 0 && (
                        <View style={s.modalPreview}>
                            <Text style={s.modalPreviewTxt}>
                                ≈ {(parseFloat(amount) / currentNAV).toFixed(4)} units @ ₹{currentNAV.toFixed(2)}
                            </Text>
                        </View>
                    )}
                    <View style={s.modalBtns}>
                        <TouchableOpacity style={s.modalCancelBtn} onPress={onClose}>
                            <Text style={s.modalCancelTxt}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[s.modalConfirmBtn, isBuy ? { backgroundColor: C.primary } : { backgroundColor: C.red }, isLoading && { opacity: 0.6 }]}
                            onPress={handleConfirm} disabled={isLoading}
                        >
                            {isLoading ? <ActivityIndicator size="small" color="#FFF" /> : (
                                <Text style={s.modalConfirmTxt}>{isBuy ? 'Invest' : 'Redeem'}</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

// ──────────────────────────────────
// Technicals helpers (simulated from NAV history)
// ──────────────────────────────────
const computeTechnicals = (navHistory: { date: string; nav: number }[]) => {
    if (navHistory.length < 5) return null;

    const navs = navHistory.map(x => x.nav);
    const current = navs[navs.length - 1];

    // Simple Moving Averages
    const sma = (period: number) => {
        if (navs.length < period) return null;
        const slice = navs.slice(-period);
        return slice.reduce((a, b) => a + b, 0) / period;
    };

    const sma10 = sma(10);
    const sma20 = sma(20);
    const sma50 = sma(50);

    // RSI (14-period)
    const computeRSI = () => {
        if (navs.length < 15) return null;
        const changes = [];
        for (let i = navs.length - 15; i < navs.length; i++) {
            changes.push(navs[i] - navs[i - 1]);
        }
        const gains = changes.filter(c => c > 0);
        const losses = changes.filter(c => c < 0).map(c => Math.abs(c));
        const avgGain = gains.length > 0 ? gains.reduce((a, b) => a + b, 0) / 14 : 0;
        const avgLoss = losses.length > 0 ? losses.reduce((a, b) => a + b, 0) / 14 : 0;
        if (avgLoss === 0) return 100;
        const rs = avgGain / avgLoss;
        return 100 - (100 / (1 + rs));
    };

    const rsi = computeRSI();

    // Momentum (rate of change)
    const momentum = navs.length >= 10
        ? ((current - navs[navs.length - 10]) / navs[navs.length - 10]) * 100
        : null;

    // High/Low
    const high52w = Math.max(...navs.slice(-Math.min(365, navs.length)));
    const low52w = Math.min(...navs.slice(-Math.min(365, navs.length)));
    const fromHigh = ((current - high52w) / high52w) * 100;
    const fromLow = ((current - low52w) / low52w) * 100;

    // Overall signal
    let buySignals = 0;
    let sellSignals = 0;
    if (sma10 && current > sma10) buySignals++; else sellSignals++;
    if (sma20 && current > sma20) buySignals++; else sellSignals++;
    if (sma50 && current > sma50) buySignals++; else sellSignals++;
    if (rsi && rsi < 30) buySignals += 2; // Oversold
    if (rsi && rsi > 70) sellSignals += 2; // Overbought
    if (rsi && rsi >= 30 && rsi <= 70) buySignals++;
    if (momentum && momentum > 0) buySignals++; else if (momentum) sellSignals++;

    const signal: 'Strong Buy' | 'Buy' | 'Neutral' | 'Sell' | 'Strong Sell' =
        buySignals >= 5 ? 'Strong Buy' :
            buySignals >= 3 ? 'Buy' :
                sellSignals >= 5 ? 'Strong Sell' :
                    sellSignals >= 3 ? 'Sell' : 'Neutral';

    return { sma10, sma20, sma50, rsi, momentum, high52w, low52w, fromHigh, fromLow, signal, buySignals, sellSignals };
};

// ──────────────────────────────────
// MAIN SCREEN
// ──────────────────────────────────
export default function FundDetailScreen() {
    const navigation = useNavigation();
    const route = useRoute<FundDetailRouteProp>();
    const { fundName, schemeCode } = route.params;

    const [selectedDays, setSelectedDays] = useState(90);
    const [modalVisible, setModalVisible] = useState(false);
    const [txType, setTxType] = useState<'BUY' | 'SELL'>('BUY');
    const [activeTab, setActiveTab] = useState('Overview');

    const { portfolio, refreshPortfolio } = useVirtualPortfolio();
    const { fund, isLoading: isLoadingFund } = useMutualFundDetails(schemeCode);
    const { navHistory, isLoading: isLoadingHistory } = useNAVHistory(schemeCode, selectedDays);
    const buyMF = useBuyMutualFund();
    const sellMF = useSellMutualFund();

    const { news } = useLatestNews(15);
    const fundKw = useMemo(() => {
        return fundName.toLowerCase().split(/[\s\-]+/).slice(0, 2).filter((w: string) => w.length > 2);
    }, [fundName]);
    const relatedNews = useMemo(() => {
        if (!news) return [];
        return news.filter((a: any) => {
            const t = (a.title || '').toLowerCase();
            const d = (a.description || '').toLowerCase();
            return fundKw.some((kw: string) => t.includes(kw) || d.includes(kw));
        }).slice(0, 5);
    }, [news, fundKw]);
    // Also show general market news if no fund-specific found
    const displayNews = useMemo(() => {
        if (relatedNews.length >= 2) return relatedNews;
        return (news || []).slice(0, 5);
    }, [relatedNews, news]);

    const holding = portfolio?.holdings.find((h: any) => h.schemeCode === schemeCode);
    const technicals = useMemo(() => computeTechnicals(navHistory), [navHistory]);

    const handleBuy = () => { setTxType('BUY'); setModalVisible(true); };
    const handleSell = () => {
        if (!holding) { Alert.alert('No Holdings', 'No units to sell'); return; }
        setTxType('SELL'); setModalVisible(true);
    };

    const handleConfirmTx = async (amount: number) => {
        try {
            if (txType === 'BUY') {
                await buyMF.mutateAsync({
                    schemeCode, schemeName: fundName,
                    schemeCategory: fund?.schemeCategory || 'Mutual Fund', amount,
                });
                Alert.alert('Success', `Invested ${fmt(amount)} successfully!`);
            } else {
                const units = fund?.nav ? amount / fund.nav : 0;
                await sellMF.mutateAsync({ schemeCode, units });
                Alert.alert('Success', `Redeemed ${fmt(amount)} successfully!`);
            }
            setModalVisible(false);
            refreshPortfolio();
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Transaction failed');
        }
    };

    // Returns
    const returns = useMemo(() => {
        if (navHistory.length < 2) return { change: 0, pct: 0 };
        const latest = navHistory[navHistory.length - 1]?.nav || 0;
        const oldest = navHistory[0]?.nav || latest;
        const ch = latest - oldest;
        return { change: ch, pct: oldest > 0 ? (ch / oldest) * 100 : 0 };
    }, [navHistory]);
    const isPos = returns.pct >= 0;

    // Chart data
    const chartData = useMemo(() => {
        if (navHistory.length === 0) return [];
        return navHistory.map((item, i) => {
            let ts: number;
            try {
                const p = item.date.split('-');
                ts = p.length === 3
                    ? (parseInt(p[0]) > 31
                        ? new Date(`${p[0]}-${p[1]}-${p[2]}`).getTime()
                        : new Date(`${p[2]}-${p[1]}-${p[0]}`).getTime())
                    : Date.now() - (navHistory.length - i) * 86400000;
            } catch { ts = Date.now() - (navHistory.length - i) * 86400000; }
            return { timestamp: ts, value: item.nav };
        });
    }, [navHistory]);

    // AMC name
    const amcName = useMemo(() => {
        const parts = fundName.split(' ');
        const amc: string[] = [];
        for (const w of parts) {
            if (['Fund', 'Mutual', '-', 'Direct', 'Plan', 'Growth'].includes(w)) break;
            amc.push(w);
        }
        return amc.join(' ') || parts.slice(0, 2).join(' ');
    }, [fundName]);

    if (isLoadingFund) {
        return (
            <SafeAreaView style={s.container}>
                <View style={s.loadingBox}>
                    <ActivityIndicator size="large" color={C.primary} />
                    <Text style={s.loadingTxt}>Loading fund details...</Text>
                </View>
            </SafeAreaView>
        );
    }

    // ──────────────────────────────────
    // OVERVIEW TAB
    // ──────────────────────────────────
    const renderOverview = () => (
        <>
            {/* Chart */}
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.chartCard}>
                <View style={s.chartHeaderRow}>
                    <View style={s.chartTitleRow}>
                        <MaterialCommunityIcons name="chart-line" size={16} color={C.text} />
                        <Text style={s.sectionTitle}>NAV History</Text>
                    </View>
                    {navHistory.length > 1 && (
                        <View style={[s.returnPill, isPos ? s.greenPill : s.redPill]}>
                            <MaterialCommunityIcons name={isPos ? 'trending-up' : 'trending-down'} size={12} color={isPos ? C.green : C.red} />
                            <Text style={[s.returnPillTxt, { color: isPos ? C.green : C.red }]}>{fmtPct(returns.pct)}</Text>
                        </View>
                    )}
                </View>

                <TimeRange selected={selectedDays} onSelect={setSelectedDays} />

                {isLoadingHistory ? (
                    <View style={s.chartPlaceholder}>
                        <ActivityIndicator size="small" color={C.primary} />
                        <Text style={s.chartPlaceholderTxt}>Loading chart...</Text>
                    </View>
                ) : chartData.length > 0 ? (
                    <View style={s.chartBox}>
                        <RNLineChart
                            data={{
                                labels: chartData.map(() => ''),
                                datasets: [{ data: chartData.map(item => item.value) }],
                            }}
                            width={width - 72}
                            height={220}
                            withDots={false}
                            withInnerLines={false}
                            withOuterLines={false}
                            withHorizontalLabels={false}
                            withVerticalLabels={false}
                            withShadow={false}
                            fromZero={false}
                            bezier
                            chartConfig={{
                                backgroundColor: C.card,
                                backgroundGradientFrom: C.card,
                                backgroundGradientTo: C.card,
                                decimalPlaces: 2,
                                color: (opacity = 1) => (isPos
                                    ? `rgba(16, 185, 129, ${opacity})`
                                    : `rgba(239, 68, 68, ${opacity})`),
                                labelColor: () => C.textMut,
                                propsForBackgroundLines: {
                                    stroke: C.border,
                                    strokeWidth: 0,
                                },
                                propsForLabels: {
                                    fontSize: 10,
                                },
                                propsForDots: {
                                    r: '0',
                                },
                            }}
                            style={{ borderRadius: 8 }}
                        />

                        {/* X-Axis Date Labels */}
                        <View style={s.xAxisRow}>
                            {(() => {
                                if (chartData.length < 2) return null;
                                // Pick evenly spaced labels
                                const labelCount = selectedDays <= 7 ? chartData.length : Math.min(5, chartData.length);
                                const step = Math.max(1, Math.floor((chartData.length - 1) / (labelCount - 1)));
                                const indices: number[] = [];
                                for (let i = 0; i < chartData.length; i += step) indices.push(i);
                                if (indices[indices.length - 1] !== chartData.length - 1) indices.push(chartData.length - 1);

                                return indices.map((idx, i) => {
                                    const d = new Date(chartData[idx].timestamp);
                                    const label = selectedDays <= 30
                                        ? `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`
                                        : `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} '${String(d.getFullYear()).slice(2)}`;
                                    return (
                                        <Text key={i} style={s.xAxisLabel}>{label}</Text>
                                    );
                                });
                            })()}
                        </View>

                        {/* Summary Row (instead of NaN PriceText) */}
                        <View style={s.chartSummaryRow}>
                            <View>
                                <Text style={s.chartSummaryLabel}>Latest NAV</Text>
                                <Text style={s.chartSummaryValue}>₹{chartData[chartData.length - 1]?.value.toFixed(2)}</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={s.chartSummaryLabel}>{selectedDays <= 7 ? '1W' : selectedDays <= 30 ? '1M' : selectedDays <= 90 ? '3M' : selectedDays <= 180 ? '6M' : '1Y'} Change</Text>
                                <Text style={[s.chartSummaryValue, { color: isPos ? C.green : C.red }]}>
                                    {isPos ? '▲' : '▼'} ₹{Math.abs(returns.change).toFixed(2)} ({fmtPct(returns.pct)})
                                </Text>
                            </View>
                        </View>
                        <Text style={s.chartHint}>NAV trend over selected range</Text>
                    </View>
                ) : (
                    <View style={s.chartPlaceholder}>
                        <MaterialCommunityIcons name="chart-line-stacked" size={40} color={C.textMut} />
                        <Text style={s.chartPlaceholderTxt}>No historical data</Text>
                    </View>
                )}
            </Animated.View>

            {/* Fund Info Grid */}
            <Animated.View entering={FadeInDown.delay(150).duration(400)} style={s.infoCard}>
                <View style={s.infoHeaderRow}>
                    <MaterialCommunityIcons name="information-outline" size={16} color={C.text} />
                    <Text style={s.sectionTitle}>Key Information</Text>
                </View>
                <View style={s.infoGrid}>
                    <InfoItem icon="office-building" label="AMC" value={amcName} />
                    <InfoItem icon="tag-outline" label="Category" value={fund?.schemeCategory || 'N/A'} />
                    <InfoItem icon="file-document-outline" label="Type" value={fund?.schemeType || 'Open Ended'} />
                    <InfoItem icon="calendar-outline" label="NAV Date" value={fund?.navDate || 'N/A'} />
                    <InfoItem icon="cash-multiple" label="Min Investment" value="₹500" />
                    <InfoItem icon="percent-outline" label="Expense Ratio" value="~0.5-1.5%" />
                    <InfoItem icon="clock-outline" label="Exit Load" value="1% (< 1yr)" />
                    <InfoItem icon="star-outline" label="Risk" value={getRiskLevel(fund?.schemeCategory)} />
                </View>
            </Animated.View>

            {/* Holdings */}
            {holding && (
                <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.holdingCard}>
                    <View style={s.infoHeaderRow}>
                        <MaterialCommunityIcons name="briefcase-outline" size={16} color={C.text} />
                        <Text style={s.sectionTitle}>Your Investment</Text>
                    </View>
                    <View style={s.holdingGrid}>
                        <HoldingRow label="Units Held" value={holding.units.toFixed(4)} />
                        <HoldingRow label="Avg. Buy NAV" value={`₹${holding.avgBuyNav.toFixed(4)}`} />
                        <HoldingRow label="Invested" value={fmt(holding.investedAmount)} />
                        <View style={s.holdingDivider} />
                        <HoldingRow label="Current Value" value={fmt(holding.currentValue)} bold />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={s.holdingLabel}>P&L</Text>
                            <View style={[s.plPill, holding.profitLoss >= 0 ? s.greenPill : s.redPill]}>
                                <MaterialCommunityIcons
                                    name={holding.profitLoss >= 0 ? 'arrow-up' : 'arrow-down'}
                                    size={11} color={holding.profitLoss >= 0 ? C.green : C.red}
                                />
                                <Text style={{ fontSize: 12, fontWeight: '600', color: holding.profitLoss >= 0 ? C.green : C.red }}>
                                    {fmt(Math.abs(holding.profitLoss))} ({fmtPct(holding.profitLossPercent)})
                                </Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>
            )}
        </>
    );

    // ──────────────────────────────────
    // NEWS TAB
    // ──────────────────────────────────
    const renderNews = () => (
        <Animated.View entering={FadeIn.delay(100).duration(400)} style={s.newsContainer}>
            {displayNews.length === 0 ? (
                <View style={s.emptyTab}>
                    <MaterialCommunityIcons name="newspaper-variant-outline" size={48} color={C.textMut} />
                    <Text style={s.emptyTabTitle}>No news available</Text>
                    <Text style={s.emptyTabSub}>Check back later for market updates</Text>
                </View>
            ) : (
                displayNews.map((article: any, i: number) => (
                    <Animated.View key={i} entering={FadeInDown.delay(i * 60).duration(400)}>
                        <View style={s.newsItem}>
                            <View style={s.newsIconCircle}>
                                <MaterialCommunityIcons name="newspaper-variant-outline" size={18} color={C.primary} />
                            </View>
                            <View style={s.newsBody}>
                                <Text style={s.newsTitle} numberOfLines={2}>{article.title}</Text>
                                {article.description && (
                                    <Text style={s.newsDesc} numberOfLines={2}>{article.description}</Text>
                                )}
                                <Text style={s.newsMeta}>
                                    {article.source || 'Market News'} · {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-IN') : ''}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>
                ))
            )}
        </Animated.View>
    );

    // ──────────────────────────────────
    // TECHNICALS TAB
    // ──────────────────────────────────
    const renderTechnicals = () => {
        if (!technicals) {
            return (
                <View style={s.emptyTab}>
                    <MaterialCommunityIcons name="chart-bell-curve-cumulative" size={48} color={C.textMut} />
                    <Text style={s.emptyTabTitle}>Not enough data</Text>
                    <Text style={s.emptyTabSub}>Need more NAV history for technical analysis</Text>
                </View>
            );
        }

        const signalColor = technicals.signal.includes('Buy') ? C.green : technicals.signal.includes('Sell') ? C.red : C.orange;
        const signalBg = technicals.signal.includes('Buy') ? C.greenBg : technicals.signal.includes('Sell') ? C.redBg : C.orangeBg;

        return (
            <Animated.View entering={FadeIn.delay(100).duration(400)}>
                {/* Overall Signal */}
                <View style={s.signalCard}>
                    <LinearGradient colors={[C.dark, '#1E2328']} style={s.signalGradient}>
                        <Text style={s.signalLabel}>Overall Signal</Text>
                        <View style={[s.signalBadge, { backgroundColor: signalBg }]}>
                            <MaterialCommunityIcons
                                name={technicals.signal.includes('Buy') ? 'thumb-up' : technicals.signal.includes('Sell') ? 'thumb-down' : 'thumbs-up-down'}
                                size={18} color={signalColor}
                            />
                            <Text style={[s.signalText, { color: signalColor }]}>{technicals.signal}</Text>
                        </View>
                        <View style={s.signalMeter}>
                            <View style={s.meterBar}>
                                <View style={[s.meterFill, {
                                    width: `${Math.round((technicals.buySignals / (technicals.buySignals + technicals.sellSignals)) * 100)}%`,
                                    backgroundColor: C.green,
                                }]} />
                            </View>
                            <View style={s.meterLabels}>
                                <Text style={[s.meterLabel, { color: C.green }]}>Buy {technicals.buySignals}</Text>
                                <Text style={[s.meterLabel, { color: C.red }]}>Sell {technicals.sellSignals}</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Moving Averages */}
                <View style={s.techCard}>
                    <View style={s.techHeaderRow}>
                        <MaterialCommunityIcons name="chart-timeline-variant" size={16} color={C.text} />
                        <Text style={s.sectionTitle}>Moving Averages</Text>
                    </View>
                    {technicals.sma10 && <TechRow label="SMA 10" value={`₹${technicals.sma10.toFixed(2)}`} signal={fund?.nav && fund.nav > technicals.sma10 ? 'Buy' : 'Sell'} />}
                    {technicals.sma20 && <TechRow label="SMA 20" value={`₹${technicals.sma20.toFixed(2)}`} signal={fund?.nav && fund.nav > technicals.sma20 ? 'Buy' : 'Sell'} />}
                    {technicals.sma50 && <TechRow label="SMA 50" value={`₹${technicals.sma50.toFixed(2)}`} signal={fund?.nav && fund.nav > technicals.sma50 ? 'Buy' : 'Sell'} />}
                </View>

                {/* Oscillators */}
                <View style={s.techCard}>
                    <View style={s.techHeaderRow}>
                        <MaterialCommunityIcons name="sine-wave" size={16} color={C.text} />
                        <Text style={s.sectionTitle}>Oscillators</Text>
                    </View>
                    {technicals.rsi !== null && (
                        <TechRow
                            label="RSI (14)"
                            value={technicals.rsi!.toFixed(1)}
                            signal={technicals.rsi! < 30 ? 'Buy' : technicals.rsi! > 70 ? 'Sell' : 'Neutral'}
                        />
                    )}
                    {technicals.momentum !== null && (
                        <TechRow
                            label="Momentum (10D)"
                            value={`${technicals.momentum! >= 0 ? '+' : ''}${technicals.momentum!.toFixed(2)}%`}
                            signal={technicals.momentum! > 0 ? 'Buy' : 'Sell'}
                        />
                    )}
                </View>

                {/* Price Range */}
                <View style={s.techCard}>
                    <View style={s.techHeaderRow}>
                        <MaterialCommunityIcons name="arrow-expand-vertical" size={16} color={C.text} />
                        <Text style={s.sectionTitle}>Price Range</Text>
                    </View>
                    <View style={s.rangeBar}>
                        <Text style={s.rangeLow}>₹{technicals.low52w.toFixed(2)}</Text>
                        <View style={s.rangeTrack}>
                            <View style={[s.rangeThumb, {
                                left: `${Math.min(100, Math.max(0, ((fund?.nav || 0) - technicals.low52w) / (technicals.high52w - technicals.low52w) * 100))}%`,
                            }]} />
                        </View>
                        <Text style={s.rangeHigh}>₹{technicals.high52w.toFixed(2)}</Text>
                    </View>
                    <View style={s.rangeStats}>
                        <Text style={s.rangeStat}>From High: <Text style={{ color: C.red }}>{technicals.fromHigh.toFixed(1)}%</Text></Text>
                        <Text style={s.rangeStat}>From Low: <Text style={{ color: C.green }}>+{technicals.fromLow.toFixed(1)}%</Text></Text>
                    </View>
                </View>

                <View style={s.techDisclaimer}>
                    <MaterialCommunityIcons name="alert-circle-outline" size={13} color={C.textMut} />
                    <Text style={s.techDisclaimerTxt}>
                        Technical indicators are calculated from NAV history and are for educational purposes only.
                    </Text>
                </View>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={s.container}>
            <StatusBar barStyle="light-content" backgroundColor={C.dark} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Gradient Header */}
                <LinearGradient colors={[C.dark, '#1E2328', '#2A3038']} style={s.header}>
                    <View style={s.topBar}>
                        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
                            <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={s.headerLabel}>Fund Details</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    <Animated.View entering={FadeInDown.delay(100).duration(400)}>
                        <Text style={s.fundName} numberOfLines={2}>{fundName}</Text>
                        <View style={s.metaRow}>
                            <View style={s.metaChip}>
                                <MaterialCommunityIcons name="office-building" size={11} color={C.primary} />
                                <Text style={s.metaChipTxt}>{amcName}</Text>
                            </View>
                            {fund?.schemeCategory && (
                                <View style={s.metaChip}>
                                    <MaterialCommunityIcons name="tag-outline" size={11} color={C.primary} />
                                    <Text style={s.metaChipTxt}>{fund.schemeCategory}</Text>
                                </View>
                            )}
                        </View>

                        <View style={s.navHeaderRow}>
                            <View>
                                <Text style={s.navLbl}>Current NAV</Text>
                                <Text style={s.navVal}>₹{fund?.nav?.toFixed(4) || '0.0000'}</Text>
                            </View>
                            {navHistory.length > 0 && (
                                <View style={[s.returnBadge, isPos ? { backgroundColor: 'rgba(16,185,129,0.15)' } : { backgroundColor: 'rgba(239,68,68,0.15)' }]}>
                                    <MaterialCommunityIcons name={isPos ? 'trending-up' : 'trending-down'} size={14} color={isPos ? C.green : C.red} />
                                    <Text style={{ fontSize: 13, fontWeight: '700', color: isPos ? C.green : C.red }}>{fmtPct(returns.pct)}</Text>
                                </View>
                            )}
                        </View>
                        {fund?.navDate && <Text style={s.navDate}>as on {fund.navDate}</Text>}
                    </Animated.View>
                </LinearGradient>

                {/* Tab Bar */}
                <TabBar active={activeTab} onSelect={setActiveTab} />

                {/* Tab Content */}
                <View style={s.tabContent}>
                    {activeTab === 'Overview' && renderOverview()}
                    {activeTab === 'News' && renderNews()}
                    {activeTab === 'Technicals' && renderTechnicals()}
                </View>

                {/* Action Buttons */}
                <Animated.View entering={FadeInDown.delay(350).duration(400)} style={s.actionRow}>
                    <TouchableOpacity style={s.buyBtn} onPress={handleBuy} activeOpacity={0.8}>
                        <LinearGradient colors={[C.primary, C.primaryDark]} style={s.actionBtnGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                            <MaterialCommunityIcons name="arrow-up-circle" size={20} color="#FFF" />
                            <Text style={s.actionBtnTxt}>{holding ? 'Invest More' : 'Invest Now'}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    {holding && (
                        <TouchableOpacity style={s.sellBtn} onPress={handleSell} activeOpacity={0.8}>
                            <MaterialCommunityIcons name="arrow-down-circle" size={20} color={C.red} />
                            <Text style={s.sellBtnTxt}>Redeem</Text>
                        </TouchableOpacity>
                    )}
                </Animated.View>

                <View style={s.disclaimerRow}>
                    <MaterialCommunityIcons name="information-outline" size={13} color={C.textMut} />
                    <Text style={s.disclaimerTxt}>Virtual portfolio for learning. Real mutual funds are subject to market risks.</Text>
                </View>
                <View style={{ height: 30 }} />
            </ScrollView>

            <TxModal
                visible={modalVisible} type={txType} holding={holding}
                cashBalance={portfolio?.cashBalance || 0} currentNAV={fund?.nav || 0}
                onClose={() => setModalVisible(false)} onConfirm={handleConfirmTx}
                isLoading={buyMF.isPending || sellMF.isPending}
            />
        </SafeAreaView>
    );
}

// ──────────────────────────────────
// Helper Components
// ──────────────────────────────────
const InfoItem = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
    <View style={s.infoItem}>
        <MaterialCommunityIcons name={icon as any} size={14} color={C.primary} />
        <Text style={s.infoLabel}>{label}</Text>
        <Text style={s.infoValue}>{value}</Text>
    </View>
);

const HoldingRow = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
    <View style={s.holdingRow}>
        <Text style={s.holdingLabel}>{label}</Text>
        <Text style={[s.holdingValue, bold && { fontWeight: '700', fontSize: 16, color: C.primary }]}>{value}</Text>
    </View>
);

const TechRow = ({ label, value, signal }: { label: string; value: string; signal: 'Buy' | 'Sell' | 'Neutral' }) => {
    const color = signal === 'Buy' ? C.green : signal === 'Sell' ? C.red : C.orange;
    const bg = signal === 'Buy' ? C.greenBg : signal === 'Sell' ? C.redBg : C.orangeBg;
    return (
        <View style={s.techRow}>
            <Text style={s.techLabel}>{label}</Text>
            <Text style={s.techValue}>{value}</Text>
            <View style={[s.techSignalPill, { backgroundColor: bg }]}>
                <Text style={[s.techSignalTxt, { color }]}>{signal}</Text>
            </View>
        </View>
    );
};

const getRiskLevel = (cat?: string) => {
    if (!cat) return 'Moderate';
    const l = cat.toLowerCase();
    if (l.includes('liquid') || l.includes('debt')) return 'Low';
    if (l.includes('large')) return 'Moderate';
    if (l.includes('flexi') || l.includes('index') || l.includes('elss')) return 'Mod-High';
    if (l.includes('mid')) return 'High';
    if (l.includes('small')) return 'Very High';
    return 'Moderate';
};

// ──────────────────────────────────
// STYLES
// ──────────────────────────────────
const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#D6EFE0' },
    loadingBox: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingTxt: { marginTop: 12, color: C.textSec, fontSize: 14 },

    // Header
    header: { paddingTop: 50, paddingBottom: 26, paddingHorizontal: 20, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
    topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
    backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
    headerLabel: { fontSize: 16, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
    fundName: { fontSize: 19, fontWeight: '800', color: '#FFF', marginBottom: 10, lineHeight: 26 },
    metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
    metaChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(123,203,155,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, gap: 4 },
    metaChipTxt: { fontSize: 11, fontWeight: '500', color: C.primary },
    navHeaderRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
    navLbl: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 2 },
    navVal: { fontSize: 28, fontWeight: '800', color: '#FFF' },
    navDate: { fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 4 },
    returnBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, gap: 4 },

    // Tabs
    tabBar: { flexDirection: 'row', marginHorizontal: 20, marginTop: 14, backgroundColor: C.card, borderRadius: 14, padding: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
    tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 10, position: 'relative' },
    tabActive: { backgroundColor: C.bg },
    tabText: { fontSize: 14, fontWeight: '600', color: C.textMut },
    tabTextActive: { color: C.primary },
    tabIndicator: { position: 'absolute', bottom: 3, width: 20, height: 3, borderRadius: 2, backgroundColor: C.primary },
    tabContent: { paddingHorizontal: 20, paddingTop: 14 },

    // Chart
    chartCard: { backgroundColor: C.card, borderRadius: 18, padding: 16, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    chartHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    chartTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: C.text },
    returnPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, gap: 3 },
    greenPill: { backgroundColor: C.greenBg },
    redPill: { backgroundColor: C.redBg },
    returnPillTxt: { fontSize: 12, fontWeight: '700' },
    chartBox: { alignItems: 'center', marginTop: 8 },
    chartPriceTxt: { fontSize: 13, fontWeight: '700', color: C.text, textAlign: 'center', marginTop: 6 },
    chartHint: { fontSize: 11, color: C.textMut, textAlign: 'center', marginTop: 6 },
    chartPlaceholder: { height: 200, justifyContent: 'center', alignItems: 'center' },
    chartPlaceholderTxt: { marginTop: 8, fontSize: 13, color: C.textMut },

    // Chart Summary & Axis
    xAxisRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginTop: 10 },
    xAxisLabel: { fontSize: 10, color: C.textMut, fontWeight: '500' },
    chartSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingHorizontal: 10 },
    chartSummaryLabel: { fontSize: 11, color: C.textSec, marginBottom: 2 },
    chartSummaryValue: { fontSize: 14, fontWeight: '700', color: C.text },

    // Range selector
    rangeRow: { flexDirection: 'row', backgroundColor: C.bg, borderRadius: 10, padding: 3, marginBottom: 6 },
    rangeBtn: { flex: 1, paddingVertical: 7, alignItems: 'center', borderRadius: 8 },
    rangeBtnActive: { backgroundColor: C.card, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 1 },
    rangeTxt: { fontSize: 13, fontWeight: '600', color: C.textMut },
    rangeTxtActive: { color: C.primary },

    // Info
    infoCard: { backgroundColor: C.card, borderRadius: 16, padding: 16, marginBottom: 14 },
    infoHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
    infoGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    infoItem: { width: '50%', flexDirection: 'column', marginBottom: 14 },
    infoLabel: { fontSize: 11, color: C.textMut, marginTop: 2, marginBottom: 1 },
    infoValue: { fontSize: 14, fontWeight: '600', color: C.text },

    // Holding
    holdingCard: { backgroundColor: C.card, borderRadius: 16, padding: 16, marginBottom: 14 },
    holdingGrid: {},
    holdingRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    holdingLabel: { fontSize: 14, color: C.textSec },
    holdingValue: { fontSize: 14, fontWeight: '500', color: C.text },
    holdingDivider: { height: 1, backgroundColor: C.border, marginVertical: 6 },
    plPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, gap: 3 },

    // News
    newsContainer: { paddingBottom: 10 },
    newsItem: { flexDirection: 'row', backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 10, alignItems: 'flex-start' },
    newsIconCircle: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.greenBg, justifyContent: 'center', alignItems: 'center', marginRight: 12, marginTop: 2 },
    newsBody: { flex: 1 },
    newsTitle: { fontSize: 14, fontWeight: '600', color: C.text, lineHeight: 19 },
    newsDesc: { fontSize: 12, color: C.textSec, marginTop: 4, lineHeight: 17 },
    newsMeta: { fontSize: 11, color: C.textMut, marginTop: 5 },

    // Technicals
    signalCard: { borderRadius: 18, overflow: 'hidden', marginBottom: 14 },
    signalGradient: { padding: 20, alignItems: 'center' },
    signalLabel: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 10 },
    signalBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 14, gap: 8, marginBottom: 16 },
    signalText: { fontSize: 18, fontWeight: '800' },
    signalMeter: { width: '100%' },
    meterBar: { height: 8, backgroundColor: C.red, borderRadius: 4, overflow: 'hidden' },
    meterFill: { height: '100%', borderRadius: 4 },
    meterLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
    meterLabel: { fontSize: 12, fontWeight: '600' },

    techCard: { backgroundColor: C.card, borderRadius: 16, padding: 16, marginBottom: 14 },
    techHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
    techRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.border },
    techLabel: { fontSize: 14, color: C.textSec, flex: 1 },
    techValue: { fontSize: 14, fontWeight: '600', color: C.text, marginRight: 10 },
    techSignalPill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8 },
    techSignalTxt: { fontSize: 12, fontWeight: '700' },

    // Price range
    rangeBar: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
    rangeLow: { fontSize: 11, color: C.red, fontWeight: '600' },
    rangeHigh: { fontSize: 11, color: C.green, fontWeight: '600' },
    rangeTrack: { flex: 1, height: 6, backgroundColor: C.border, borderRadius: 3, position: 'relative' },
    rangeThumb: { width: 14, height: 14, borderRadius: 7, backgroundColor: C.primary, position: 'absolute', top: -4, marginLeft: -7, borderWidth: 2, borderColor: C.card },
    rangeStats: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
    rangeStat: { fontSize: 12, color: C.textSec },

    techDisclaimer: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, paddingHorizontal: 4, marginBottom: 10 },
    techDisclaimerTxt: { flex: 1, fontSize: 11, color: C.textMut, lineHeight: 16 },

    // Empty tab
    emptyTab: { alignItems: 'center', paddingVertical: 50 },
    emptyTabTitle: { fontSize: 17, fontWeight: '600', color: C.text, marginTop: 12 },
    emptyTabSub: { fontSize: 13, color: C.textSec, marginTop: 4 },

    // Action buttons
    actionRow: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 14, gap: 12 },
    buyBtn: { flex: 2, borderRadius: 14, overflow: 'hidden' },
    actionBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, gap: 8 },
    actionBtnTxt: { fontSize: 16, fontWeight: '700', color: '#FFF' },
    sellBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.card, borderRadius: 14, borderWidth: 1.5, borderColor: C.red, paddingVertical: 14, gap: 6 },
    sellBtnTxt: { fontSize: 15, fontWeight: '600', color: C.red },

    // Disclaimer
    disclaimerRow: { flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 20, gap: 6 },
    disclaimerTxt: { flex: 1, fontSize: 12, color: C.textMut, lineHeight: 17 },

    // Modal
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: C.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
    modalHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
    modalTitle: { fontSize: 20, fontWeight: '700', color: C.text },
    modalInputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderColor: C.primary, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 8 },
    modalCur: { fontSize: 24, fontWeight: '800', color: C.primary, marginRight: 8 },
    modalInput: { flex: 1, fontSize: 22, fontWeight: '700', color: C.text },
    modalAvailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 4 },
    modalAvail: { fontSize: 13, color: C.green, fontWeight: '500' },
    modalPreview: { backgroundColor: C.bg, borderRadius: 12, padding: 12, marginBottom: 18 },
    modalPreviewTxt: { fontSize: 13, color: C.textSec, textAlign: 'center' },
    modalBtns: { flexDirection: 'row', gap: 12 },
    modalCancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: C.bg, alignItems: 'center' },
    modalCancelTxt: { fontSize: 15, fontWeight: '600', color: C.textSec },
    modalConfirmBtn: { flex: 2, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
    modalConfirmTxt: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});
