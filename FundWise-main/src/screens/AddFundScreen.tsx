import React, { useState, useRef, useEffect } from 'react';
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
    Keyboard,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp, FadeIn, SlideInRight } from 'react-native-reanimated';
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
                    <View style={[styles.fundIconCircle, { backgroundColor: hasNavData ? COLORS.accentGreen : '#F3F4F6' }]}>
                        <MaterialCommunityIcons
                            name={getCategoryIcon(fund.schemeCategory) as any}
                            size={22}
                            color={hasNavData ? COLORS.primary : COLORS.textMuted}
                        />
                    </View>
                    <View style={styles.fundCardInfo}>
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
                        <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textMuted} />
                    )}
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

// Helper to get icon for category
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
                <MaterialCommunityIcons name="cash-multiple" size={20} color={COLORS.primary} />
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
                    placeholderTextColor={COLORS.textMuted}
                />
            </View>
            <View style={styles.cashRow}>
                <MaterialCommunityIcons name="wallet-outline" size={14} color={COLORS.success} />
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
                <MaterialCommunityIcons name="magnify" size={22} color={COLORS.textMuted} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search mutual funds..."
                    placeholderTextColor={COLORS.textMuted}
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
                        <View style={styles.sectionHeader}>
                            <MaterialCommunityIcons name="text-search" size={18} color={COLORS.primary} />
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
                        <View style={styles.sectionHeader}>
                            <MaterialCommunityIcons name="star-outline" size={18} color={COLORS.warning} />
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
                    colors={['#ECFDF5', '#F0FBF4', '#FFFFFF']}
                    style={styles.selectedFundGradient}
                >
                    <View style={styles.selectedFundIconCircle}>
                        <MaterialCommunityIcons
                            name={getCategoryIcon(selectedFund?.category) as any}
                            size={28}
                            color={COLORS.primary}
                        />
                    </View>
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
                        colors={(!amount || parseFloat(amount) < 100 || buyMutualFund.isPending)
                            ? ['#D1D5DB', '#9CA3AF']
                            : [COLORS.primary, COLORS.primaryDark]}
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
                <MaterialCommunityIcons name="information-outline" size={14} color={COLORS.textMuted} />
                <Text style={styles.investDisclaimer}>
                    Virtual investment for learning. Real mutual funds are subject to market risks.
                </Text>
            </View>
        </ScrollView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <MaterialCommunityIcons name="arrow-left" size={22} color={COLORS.dark} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {step === 'search' ? 'Add Fund' : 'Invest'}
                </Text>
                <View style={styles.headerSpacer} />
            </View>

            {step === 'search' ? renderSearchStep() : renderInvestStep()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.card,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.dark,
    },
    headerSpacer: {
        width: 40,
    },
    // Search
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        marginHorizontal: 20,
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: COLORS.textPrimary,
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
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    categoryFilterChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    categoryFilterText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.textSecondary,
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
        backgroundColor: COLORS.card,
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
        backgroundColor: '#F3F4F6',
        marginRight: 12,
    },
    shimmerLines: {
        flex: 1,
    },
    shimmerLine: {
        height: 12,
        borderRadius: 6,
        backgroundColor: '#F3F4F6',
    },
    shimmerPrice: {
        alignItems: 'flex-end',
    },
    // Fund card
    fundCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.card,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
        elevation: 1,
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
    },
    fundCardInfo: {
        flex: 1,
        marginRight: 8,
    },
    fundCardName: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
        lineHeight: 19,
    },
    categoryChip: {
        alignSelf: 'flex-start',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,
    },
    categoryChipText: {
        fontSize: 11,
        fontWeight: '500',
        color: COLORS.textSecondary,
    },
    fundCardRight: {
        alignItems: 'flex-end',
        minWidth: 70,
    },
    fundNavPrice: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.textPrimary,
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
        paddingHorizontal: 20,
    },
    popularSection: {
        paddingHorizontal: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        gap: 6,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    sectionSubtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginBottom: 14,
    },
    noCategoryMatch: {
        fontSize: 14,
        color: COLORS.textMuted,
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
        color: COLORS.textPrimary,
        marginTop: 12,
        marginBottom: 4,
    },
    noResultsHint: {
        fontSize: 14,
        color: COLORS.textSecondary,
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
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    selectedFundGradient: {
        padding: 24,
        alignItems: 'center',
    },
    selectedFundIconCircle: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 3,
    },
    selectedFundName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: 6,
    },
    selectedCategoryChip: {
        backgroundColor: COLORS.primary + '20',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    selectedCategoryText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primaryDark,
    },
    navInfo: {
        marginTop: 16,
        alignItems: 'center',
    },
    navLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    navValue: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.primary,
        marginTop: 2,
    },
    navDate: {
        fontSize: 11,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    // Amount
    amountSection: {
        backgroundColor: COLORS.card,
        borderRadius: 18,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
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
        color: COLORS.textPrimary,
    },
    amountInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 8,
    },
    currencySymbol: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.primary,
        marginRight: 8,
    },
    amountInput: {
        flex: 1,
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    cashRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 4,
    },
    cashAvailable: {
        fontSize: 13,
        color: COLORS.success,
        fontWeight: '500',
    },
    presetAmounts: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    presetButton: {
        backgroundColor: COLORS.accentGreen,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 20,
    },
    presetButtonDisabled: {
        backgroundColor: '#F5F5F5',
    },
    presetButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.primaryDark,
    },
    presetButtonTextDisabled: {
        color: COLORS.textMuted,
    },
    // Preview
    previewCard: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 18,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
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
        color: COLORS.textPrimary,
    },
    previewRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    previewLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    previewValue: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    previewValueBold: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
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
    investButtonDisabled: {},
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
        color: COLORS.textMuted,
        lineHeight: 18,
    },
});
