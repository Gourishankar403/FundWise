import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StatusBar,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
    Alert,
    Keyboard,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp, FadeIn, SlideInRight } from 'react-native-reanimated';
import { GRADIENTS } from '../lib/theme';
import {
    useMutualFundSearch,
    useMutualFundDetails,
    useBuyMutualFund,
    useVirtualPortfolio,
} from '../hooks/useVirtualPortfolio';
import type { MutualFundSearchResult } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Theme colors
const COLORS = {
    primary: '#7BCB9B',
    primaryDark: '#5BA87A',
    dark: '#111315',
    background: '#F4F6F8',
    card: '#FFFFFF',
    textPrimary: '#111315',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    border: '#E5E7EB',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    accentGreen: '#ECFDF5',
    accentRed: '#FEF2F2',
};

// Category filters
const CATEGORY_FILTERS = ['All', 'Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'Index Fund', 'ELSS', 'Debt'];

// Format currency
const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
};

// Shimmer placeholder for loading
const ShimmerCard = ({ index }: { index: number }) => (
    <Animated.View
        entering={FadeIn.delay(index * 100).duration(300)}
        style={styles.shimmerCard}
    >
        <View style={styles.shimmerRow}>
            <View style={[styles.shimmerCircle]} />
            <View style={styles.shimmerLines}>
                <View style={[styles.shimmerLine, { width: '80%' }]} />
                <View style={[styles.shimmerLine, { width: '50%', marginTop: 6 }]} />
            </View>
            <View style={styles.shimmerPrice}>
                <View style={[styles.shimmerLine, { width: 60 }]} />
                <View style={[styles.shimmerLine, { width: 40, marginTop: 6 }]} />
            </View>
        </View>
    </Animated.View>
);

// Rich Fund Search Result Card with NAV + Daily Change
const FundCard = ({
    fund,
    index,
    onSelect,
}: {
    fund: MutualFundSearchResult;
    index: number;
    onSelect: () => void;
}) => {
    const isPositive = (fund.dayChange ?? 0) >= 0;
    const hasNavData = fund.nav !== undefined && fund.nav > 0;

    return (
        <Animated.View entering={FadeInDown.delay(index * 60).duration(400).springify()}>
            <TouchableOpacity style={styles.fundCard} onPress={onSelect} activeOpacity={0.7}>
                <View style={styles.fundCardLeft}>
                    <View style={styles.fundIconCircle}>
                        {AMC_LOGOS[getAmcName(fund.schemeName)] ? (
                            <Image source={AMC_LOGOS[getAmcName(fund.schemeName)]} style={{ width: 44, height: 44, resizeMode: 'cover', borderRadius: 12 }} />
                        ) : (
                            <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFF' }}>
                                {getAmcAbbreviation(fund.schemeName)}
                            </Text>
                        )}
                    </View>
                    <View style={styles.fundCardInfo}>
                        {fund.schemeName.includes('Franklin') && (
                            <View style={styles.recommendedBadge}>
                                <MaterialCommunityIcons name="star-circle" size={14} color="#FFF" />
                                <Text style={styles.recommendedText}>Top Pick</Text>
                            </View>
                        )}
                        <Text style={{ fontSize: 11, fontWeight: '700', color: 'rgba(255, 255, 255, 0.9)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                            {getAmcName(fund.schemeName)} Mutual Fund
                        </Text>
                        <Text style={styles.fundCardName} numberOfLines={2}>
                            {fund.schemeName}
                        </Text>
                        {fund.schemeCategory && (
                            <View style={styles.categoryChip}>
                                <Text style={styles.categoryChipText}>{fund.schemeCategory}</Text>
                            </View>
                        )}
                    </View>
                </View>
                <View style={styles.fundCardRight}>
                    {hasNavData ? (
                        <>
                            <Text style={styles.fundNavPrice}>₹{fund.nav!.toFixed(2)}</Text>
                            {fund.dayChangePercent !== undefined && (
                                <View style={[styles.changeBadge, isPositive ? styles.changeBadgeGreen : styles.changeBadgeRed]}>
                                    <MaterialCommunityIcons
                                        name={isPositive ? 'trending-up' : 'trending-down'}
                                        size={12}
                                        color={isPositive ? COLORS.success : COLORS.danger}
                                    />
                                    <Text style={[styles.changeText, isPositive ? styles.changeTextGreen : styles.changeTextRed]}>
                                        {isPositive ? '+' : ''}{fund.dayChangePercent.toFixed(2)}%
                                    </Text>
                                </View>
                            )}
                        </>
                    ) : (
                        <Ionicons name="chevron-forward" size={20} color="rgba(255, 255, 255, 0.8)" />
                    )}
                </View>
                {fund.schemeName.includes('Franklin') && (
                    <Image source={require('../../photos/mascott poses/Good_Job.png')} style={{ position: 'absolute', right: 16, top: 12, width: 44, height: 44, resizeMode: 'contain' }} />
                )}
            </TouchableOpacity>
        </Animated.View>
    );
};

// Helper to extract AMC Name
const getAmcName = (schemeName: string = '') => {
    const parts = schemeName.split(' ');
    if (parts.length > 0 && parts[0].length > 1) {
        if (parts[0].toLowerCase() === 'aditya' && parts[1]?.toLowerCase() === 'birla') return 'Aditya Birla';
        if (parts[0].toLowerCase() === 'tata') return 'Tata';
        if (parts[0].toLowerCase() === 'sbi') return 'SBI';
        if (parts[0].toLowerCase() === 'hdfc') return 'HDFC';
        if (parts[0].toLowerCase() === 'icici') return 'ICICI';
        if (parts[0].toLowerCase() === 'nippon') return 'Nippon India';
        if (parts[0].toLowerCase() === 'franklin') return 'Franklin';
        if (parts[0].toLowerCase() === 'mirae') return 'Mirae Asset';
        return parts[0];
    }
    return 'AMC';
};

const getAmcAbbreviation = (schemeName: string = '') => {
    const amc = getAmcName(schemeName).replace(' ', '').toUpperCase();
    if (amc.startsWith('ADITYA')) return 'ABSL';
    if (amc.startsWith('NIPPON')) return 'NIP';
    return amc.length <= 4 ? amc : amc.substring(0, 3);
};

// Helper to get icon for category
const AMC_LOGOS: Record<string, any> = {
    'SBI': require('../../photos/amc_logos/sbi.png'),
    'Axis': require('../../photos/amc_logos/axis.png'),
    'HDFC': require('../../photos/amc_logos/hdfc.png'),
    'ICICI': require('../../photos/amc_logos/icici.png'),
    'Nippon India': require('../../photos/amc_logos/nippon.png'),
    'Aditya Birla': require('../../photos/amc_logos/abs1.png'),
    'Mirae Asset': require('../../photos/amc_logos/mirae.png'),
    'Tata': require('../../photos/amc_logos/tata.png'),
    'Franklin': require('../../photos/amc_logos/franklin_templeton.png'),
};

const getCategoryIcon = (category?: string): string => {
    if (!category) return 'chart-line';
    const lower = category.toLowerCase();
    if (lower.includes('large')) return 'chart-areaspline';
    if (lower.includes('mid')) return 'chart-bar';
    if (lower.includes('small')) return 'chart-scatter-plot';
    if (lower.includes('flexi')) return 'chart-timeline-variant-shimmer';
    if (lower.includes('index')) return 'chart-line';
    if (lower.includes('elss') || lower.includes('tax')) return 'shield-check';
    if (lower.includes('debt') || lower.includes('liquid') || lower.includes('bond')) return 'bank';
    return 'chart-line';
};

// Amount Input Component  
const AmountInput = ({
    amount,
    onChange,
    cashBalance,
}: {
    amount: string;
    onChange: (value: string) => void;
    cashBalance: number;
}) => {
    const presetAmounts = [1000, 5000, 10000, 25000, 50000, 100000];

    return (
        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.amountSection}>
            <View style={styles.amountHeader}>
                <MaterialCommunityIcons name="cash-multiple" size={20} color="#FFF" />
                <Text style={styles.amountLabel}>Investment Amount</Text>
            </View>
            <View style={styles.amountInputContainer}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                    style={styles.amountInput}
                    value={amount}
                    onChangeText={onChange}
                    keyboardType="numeric"
                    placeholder="Enter amount"
                    placeholderTextColor="rgba(255, 255, 255, 0.85)"
                />
            </View>
            <View style={styles.cashRow}>
                <MaterialCommunityIcons name="wallet-outline" size={14} color="#FFF" />
                <Text style={styles.cashAvailable}>
                    Available: {formatCurrency(cashBalance)}
                </Text>
            </View>

            <View style={styles.presetAmounts}>
                {presetAmounts.map((preset) => (
                    <TouchableOpacity
                        key={preset}
                        style={[
                            styles.presetButton,
                            preset > cashBalance && styles.presetButtonDisabled,
                        ]}
                        onPress={() => onChange(preset.toString())}
                        disabled={preset > cashBalance}
                    >
                        <Text
                            style={[
                                styles.presetButtonText,
                                preset > cashBalance && styles.presetButtonTextDisabled,
                            ]}
                        >
                            {formatCurrency(preset)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </Animated.View>
    );
};

export default function AddFundScreen() {
    const navigation = useNavigation();
    const { portfolio } = useVirtualPortfolio();
    const { query, results, isSearching, search, clearSearch, popularFunds } =
        useMutualFundSearch();
    const buyMutualFund = useBuyMutualFund();

    const [step, setStep] = useState<'search' | 'invest'>('search');
    const [selectedFund, setSelectedFund] = useState<{
        schemeCode: string;
        schemeName: string;
        category: string;
    } | null>(null);
    const [amount, setAmount] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const { fund: fundDetails, isLoading: isLoadingDetails } = useMutualFundDetails(
        selectedFund?.schemeCode || ''
    );

    const cashBalance = portfolio?.cashBalance || 1000000;

    const handleSearchChange = (text: string) => {
        search(text);
    };

    const handleSelectFund = (fund: MutualFundSearchResult) => {
        setSelectedFund({
            schemeCode: fund.schemeCode,
            schemeName: fund.schemeName,
            category: fund.schemeCategory || 'Mutual Fund',
        });
        setStep('invest');
        Keyboard.dismiss();
    };

    const handleBack = () => {
        if (step === 'invest') {
            setStep('search');
            setSelectedFund(null);
            setAmount('');
        } else {
            navigation.goBack();
        }
    };

    const handleInvest = async () => {
        if (!selectedFund) return;

        const investAmount = parseFloat(amount);

        if (isNaN(investAmount) || investAmount < 100) {
            Alert.alert('Invalid Amount', 'Minimum investment is ₹100');
            return;
        }

        if (investAmount > cashBalance) {
            Alert.alert('Insufficient Balance', 'You don\'t have enough cash balance');
            return;
        }

        try {
            await buyMutualFund.mutateAsync({
                schemeCode: selectedFund.schemeCode,
                schemeName: selectedFund.schemeName,
                schemeCategory: selectedFund.category,
                amount: investAmount,
            });

            Alert.alert(
                'Investment Successful!',
                `You've invested ${formatCurrency(investAmount)} in ${selectedFund.schemeName}`,
                [
                    {
                        text: 'View Portfolio',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        } catch (error: any) {
            Alert.alert('Investment Failed', error.message || 'Please try again.');
        }
    };

    // Filter popular funds by category
    const filteredPopularFunds = selectedCategory === 'All'
        ? popularFunds
        : popularFunds.filter(f => f.schemeCategory?.toLowerCase().includes(selectedCategory.toLowerCase()));

    const renderSearchStep = () => (
        <>
            {/* Search Input */}
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.searchContainer}>
                <MaterialCommunityIcons name="magnify" size={22} color="#FFFFFF" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search mutual funds..."
                    placeholderTextColor="rgba(255, 255, 255, 0.85)"
                    value={query}
                    onChangeText={handleSearchChange}
                    autoFocus
                />
                {query.length > 0 && (
                    <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
                        <MaterialCommunityIcons name="close-circle" size={20} color={COLORS.textMuted} />
                    </TouchableOpacity>
                )}
            </Animated.View>

            {/* Category Filter Chips (only when no search query) */}
            {query.length < 2 && (
                <Animated.View entering={FadeInDown.delay(200).duration(400)}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoryFilters}
                    >
                        {CATEGORY_FILTERS.map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                style={[
                                    styles.categoryFilterChip,
                                    selectedCategory === cat && styles.categoryFilterChipActive,
                                ]}
                                onPress={() => setSelectedCategory(cat)}
                            >
                                <Text style={[
                                    styles.categoryFilterText,
                                    selectedCategory === cat && styles.categoryFilterTextActive,
                                ]}>
                                    {cat}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </Animated.View>
            )}

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {isSearching ? (
                    <View style={styles.shimmerContainer}>
                        {[0, 1, 2, 3, 4].map(i => <ShimmerCard key={i} index={i} />)}
                    </View>
                ) : query.length >= 2 && results.length > 0 ? (
                    <View style={styles.resultsSection}>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.sectionTitle}>
                                {results.length} Results
                            </Text>
                        </View>
                        {results.map((fund, i) => (
                            <FundCard
                                key={fund.schemeCode}
                                fund={fund}
                                index={i}
                                onSelect={() => handleSelectFund(fund)}
                            />
                        ))}
                    </View>
                ) : query.length >= 2 && results.length === 0 ? (
                    <Animated.View entering={FadeIn.duration(400)} style={styles.noResultsContainer}>
                        <MaterialCommunityIcons name="magnify-close" size={56} color={COLORS.textMuted} />
                        <Text style={styles.noResultsText}>No funds found</Text>
                        <Text style={styles.noResultsHint}>
                            Try searching with a different keyword
                        </Text>
                    </Animated.View>
                ) : (
                    <View style={styles.popularSection}>
                        <View style={{alignItems: 'center'}}>
                            <Text style={styles.sectionTitle}>Top Funds</Text>
                        </View>
                        <Text style={styles.sectionSubtitle}>
                            Curated high-quality Direct Growth funds
                        </Text>
                        {filteredPopularFunds.map((fund, i) => (
                            <FundCard
                                key={fund.schemeCode}
                                fund={fund}
                                index={i}
                                onSelect={() => handleSelectFund(fund)}
                            />
                        ))}
                        {filteredPopularFunds.length === 0 && (
                            <Text style={styles.noCategoryMatch}>No funds in this category</Text>
                        )}
                    </View>
                )}
                <View style={{ height: 30 }} />
            </ScrollView>
        </>
    );

    const renderInvestStep = () => (
        <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.investContent}
        >
            {/* Selected Fund Card */}
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.selectedFundCard}>
                <LinearGradient
                    colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}
                    style={styles.selectedFundGradient}
                >
                      <View style={[styles.selectedFundIconCircle, { backgroundColor: 'transparent', overflow: 'visible' }]}>
                          {AMC_LOGOS[getAmcName(selectedFund?.schemeName)] ? (
                              <Image source={AMC_LOGOS[getAmcName(selectedFund?.schemeName)]} style={{ width: 60, height: 60, resizeMode: 'cover', borderRadius: 16 }} />
                          ) : (
                              <Text style={{ fontSize: 18, fontWeight: '800', color: '#FFF' }}>
                                  {getAmcAbbreviation(selectedFund?.schemeName)}
                              </Text>
                          )}
                      </View>
                      <Text style={{ fontSize: 12, fontWeight: '700', color: '#FFF', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>
                          {getAmcName(selectedFund?.schemeName)} Mutual Fund
                      </Text>
                    <Text style={styles.selectedFundName}>{selectedFund?.schemeName}</Text>
                    <View style={styles.selectedCategoryChip}>
                        <Text style={styles.selectedCategoryText}>{selectedFund?.category}</Text>
                    </View>

                    {isLoadingDetails ? (
                        <ActivityIndicator size="small" color={COLORS.primary} style={{ marginTop: 16 }} />
                    ) : fundDetails ? (
                        <View style={styles.navInfo}>
                            <Text style={styles.navLabel}>Current NAV</Text>
                            <Text style={styles.navValue}>₹{fundDetails.nav.toFixed(4)}</Text>
                            <Text style={styles.navDate}>as on {fundDetails.navDate}</Text>
                        </View>
                    ) : null}
                </LinearGradient>
            </Animated.View>

            {/* Amount Input */}
            <AmountInput
                amount={amount}
                onChange={setAmount}
                cashBalance={cashBalance}
            />

            {/* Investment Preview */}
            {amount && parseFloat(amount) >= 100 && fundDetails && (
                <Animated.View entering={FadeInDown.delay(300).duration(400)} style={styles.previewCard}>
                    <View style={styles.previewHeader}>
                        <MaterialCommunityIcons name="receipt" size={18} color={COLORS.primary} />
                        <Text style={styles.previewTitle}>Investment Preview</Text>
                    </View>
                    <View style={styles.previewRow}>
                        <Text style={styles.previewLabel}>Amount</Text>
                        <Text style={styles.previewValue}>{formatCurrency(parseFloat(amount))}</Text>
                    </View>
                    <View style={styles.previewRow}>
                        <Text style={styles.previewLabel}>NAV</Text>
                        <Text style={styles.previewValue}>₹{fundDetails.nav.toFixed(4)}</Text>
                    </View>
                    <View style={styles.previewDivider} />
                    <View style={styles.previewRow}>
                        <Text style={styles.previewLabel}>Units (approx)</Text>
                        <Text style={styles.previewValueBold}>
                            {(parseFloat(amount) / fundDetails.nav).toFixed(4)}
                        </Text>
                    </View>
                </Animated.View>
            )}

            {/* Invest Button */}
            <Animated.View entering={FadeInUp.delay(400).duration(400)}>
                <TouchableOpacity
                    style={[
                        styles.investButton,
                        (!amount || parseFloat(amount) < 100 || buyMutualFund.isPending) &&
                        styles.investButtonDisabled,
                    ]}
                    onPress={handleInvest}
                    disabled={!amount || parseFloat(amount) < 100 || buyMutualFund.isPending}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#0A7D56', '#086344']}
                        style={styles.investButtonGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        {buyMutualFund.isPending ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <>
                                <MaterialCommunityIcons name="rocket-launch" size={20} color="#FFFFFF" />
                                <Text style={styles.investButtonText}>
                                    Invest {amount ? formatCurrency(parseFloat(amount) || 0) : ''}
                                </Text>
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>

            {/* Disclaimer */}
            <View style={styles.disclaimerRow}>
                <MaterialCommunityIcons name="information-outline" size={14} color={COLORS.textSecondary} />
                <Text style={[styles.investDisclaimer, { color: COLORS.textSecondary }]}>
                    Virtual investment for learning. Real mutual funds are subject to market risks.
                </Text>
            </View>
        </ScrollView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0B8B70" />



            {/* Header */}
            <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.topBar}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={[styles.headerSpacer, { width: 55, alignItems: 'flex-end', justifyContent: 'center', paddingRight: 4 }]}>
                    <Image source={require('../../photos/mascott poses/banker.png')} style={{ width: 55, height: 55, resizeMode: 'contain' }} />
                </View>
            </LinearGradient>

            {step === 'search' ? renderSearchStep() : renderInvestStep()}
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
        paddingBottom: 12,
        paddingHorizontal: 20,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 10,
        marginHorizontal: 16,
        borderRadius: 30,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
    },
    headerSpacer: {
        width: 40,
    },
    // Search
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0A7D56',
        marginHorizontal: 20,
        borderRadius: 24,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginBottom: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#FFF',
        marginLeft: 10,
    },
    clearButton: {
        padding: 4,
    },
    // Category filters
    categoryFilters: {
        paddingHorizontal: 20,
        paddingBottom: 12,
        gap: 8,
    },
    categoryFilterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#0A7D56',
    },
    categoryFilterChipActive: {
        backgroundColor: COLORS.primaryDark,
    },
    categoryFilterText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    categoryFilterTextActive: {
        color: '#FFFFFF',
    },
    scrollView: {
        flex: 1,
    },
    // Shimmer loading
    shimmerContainer: {
        paddingHorizontal: 20,
    },
    shimmerCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
    },
    shimmerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    shimmerCircle: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        marginRight: 12,
    },
    shimmerLines: {
        flex: 1,
    },
    shimmerLine: {
        height: 12,
        borderRadius: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    shimmerPrice: {
        alignItems: 'flex-end',
    },
    // Fund card
    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 24,
        padding: 16,
        marginBottom: 10,
    },
    fundCardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    fundIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    fundCardInfo: {
        flex: 1,
        marginRight: 8,
    },
    fundCardName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFF',
        lineHeight: 19,
    },
    recommendedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.warning,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 6,
        gap: 4,
    },
    recommendedText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#FFF',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    categoryChip: {
        alignSelf: 'flex-start',
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 2,
        borderRadius: 0,
        marginTop: 4,
    },
    categoryChipText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFF',
    },
    fundCardRight: {
        alignItems: 'flex-end',
        minWidth: 70,
    },
    fundNavPrice: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFF',
    },
    changeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,
        gap: 2,
    },
    changeBadgeGreen: {
        backgroundColor: COLORS.accentGreen,
    },
    changeBadgeRed: {
        backgroundColor: COLORS.accentRed,
    },
    changeText: {
        fontSize: 11,
        fontWeight: '600',
    },
    changeTextGreen: {
        color: COLORS.success,
    },
    changeTextRed: {
        color: COLORS.danger,
    },
    // Sections
    resultsSection: {
        backgroundColor: '#0A7D56',
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingBottom: 24,
        paddingTop: 16,
        marginHorizontal: 16,
        marginBottom: 24,
    },
    transparentCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingBottom: 24,
        paddingTop: 16,
        marginHorizontal: 16,
        marginBottom: 24,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    popularSection: {
        backgroundColor: '#0A7D56',
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingBottom: 24,
        paddingTop: 16,
        marginHorizontal: 16,
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        gap: 6,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFF',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        overflow: 'hidden',
        textAlign: 'center',
        marginBottom: 16,
        textTransform: 'uppercase',
    },
    sectionSubtitle: {
        fontSize: 14,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.9)',
        marginBottom: 16,
        textAlign: 'center',
    },
    noCategoryMatch: {
        fontSize: 14,
        color: '#FFF',
        textAlign: 'center',
        paddingVertical: 24,
    },
    // No results
    noResultsContainer: {
        alignItems: 'center',
        padding: 50,
    },
    noResultsText: {
        fontSize: 17,
        fontWeight: '600',
        color: '#FFF',
        marginTop: 12,
        marginBottom: 4,
    },
    noResultsHint: {
        fontSize: 14,
        color: '#FFF',
    },
    // Invest step
    investContent: {
        padding: 20,
        paddingBottom: 40,
    },
    selectedFundCard: {
        borderRadius: 20,
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        backgroundColor: '#0A7D56',
    },
    selectedFundGradient: {
        padding: 24,
        alignItems: 'center',
    },
    selectedFundIconCircle: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    selectedFundName: {
        fontSize: 22,
        fontWeight: '800',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 6,
    },
    selectedCategoryChip: {
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 4,
        borderRadius: 0,
    },
    selectedCategoryText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFF',
    },
    navInfo: {
        marginTop: 16,
        alignItems: 'center',
    },
    navLabel: {
        fontSize: 12,
        color: '#FFF',
    },
    navValue: {
        fontSize: 26,
        fontWeight: '800',
        color: '#FFF',
        marginTop: 2,
    },
    navDate: {
        fontSize: 11,
        color: '#FFF',
        marginTop: 2,
    },
    // Amount
    amountSection: {
        backgroundColor: '#0A7D56',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 18,
        padding: 20,
        marginBottom: 20,
    },
    amountHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
        gap: 8,
    },
    amountLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFF',
    },
    amountInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 8,
    },
    currencySymbol: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFF',
        marginRight: 8,
    },
    amountInput: {
        flex: 1,
        fontSize: 24,
        fontWeight: '700',
        color: '#FFF',
    },
    cashRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 4,
    },
    cashAvailable: {
        fontSize: 13,
        color: '#FFF',
        opacity: 0.8,
        fontWeight: '500',
    },
    presetAmounts: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    presetButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    presetButtonDisabled: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    presetButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#FFF',
    },
    presetButtonTextDisabled: {
        color: 'rgba(255, 255, 255, 0.4)',
    },
    // Preview
    previewCard: {
        backgroundColor: '#0A7D56',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 16,
        padding: 18,
        marginBottom: 20,
    },
    previewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
        gap: 6,
    },
    previewTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFF',
    },
    previewRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    previewLabel: {
        fontSize: 14,
        color: '#FFF',
    },
    previewValue: {
        fontSize: 14,
        fontWeight: '500',
        color: '#FFF',
    },
    previewValueBold: {
        fontSize: 22,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 4,
    },
    previewDivider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 8,
    },
    // Invest button
    investButton: {
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
    },
    investButtonDisabled: {
        opacity: 0.8,
    },
    investButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        gap: 8,
    },
    investButtonText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    disclaimerRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 6,
        paddingHorizontal: 4,
    },
    investDisclaimer: {
        flex: 1,
        fontSize: 12,
        color: '#FFF',
        lineHeight: 18,
    },
});
