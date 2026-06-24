import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_MONTHLY_INVESTMENT = 5000;
const DEFAULT_EXPECTED_RETURN = 12;
const DEFAULT_TIME_PERIOD = 10;
const DEFAULT_STEP_UP = 10;

const EditableValue = ({ value, onValueChange, label, prefix = '', suffix = '', min, max, step = 1, formatDisplay }: any) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [inputValue, setInputValue] = useState(value.toString());
    const handleOpen = () => { setInputValue(value.toString()); setModalVisible(true); };
    const handleSave = () => {
        let v = parseFloat(inputValue.replace(/,/g, ''));
        if (isNaN(v)) v = min;
        v = Math.max(min, Math.min(max, v));
        v = Math.round(v / step) * step;
        onValueChange(v); setModalVisible(false);
    };
    const displayValue = formatDisplay ? formatDisplay(value) : `${prefix}${value.toLocaleString()}${suffix}`;
    return (
        <>
            <TouchableOpacity onPress={handleOpen} style={styles.editableValueContainer}>
                <Text style={styles.editableValue}>{displayValue}</Text>
            </TouchableOpacity>
            <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{label}</Text>
                        <View style={styles.modalInputContainer}>
                            {prefix ? <Text style={styles.modalPrefix}>{prefix}</Text> : null}
                            <TextInput style={styles.modalInput} value={inputValue} onChangeText={setInputValue} keyboardType="numeric" autoFocus selectTextOnFocus />
                            {suffix ? <Text style={styles.modalSuffix}>{suffix}</Text> : null}
                        </View>
                        <Text style={styles.modalHint}>Range: {prefix}{min.toLocaleString()}{suffix} - {prefix}{max.toLocaleString()}{suffix}</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={[styles.modalButton, styles.modalCancelButton]} onPress={() => setModalVisible(false)}><Text style={styles.modalCancelText}>Cancel</Text></TouchableOpacity>
                            <TouchableOpacity style={[styles.modalButton, styles.modalSaveButton]} onPress={handleSave}><Text style={styles.modalSaveText}>Save</Text></TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </>
    );
};

export default function StepUpSIPCalculatorScreen() {
    const navigation = useNavigation();
    const [monthlyInvestment, setMonthlyInvestment] = useState(DEFAULT_MONTHLY_INVESTMENT);
    const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
    const [timePeriod, setTimePeriod] = useState(DEFAULT_TIME_PERIOD);
    const [annualStepUp, setAnnualStepUp] = useState(DEFAULT_STEP_UP);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        let totalInvested = 0;
        let totalValue = 0;
        let currentMonthlyInvestment = monthlyInvestment;
        const monthlyRate = expectedReturn / 12 / 100;

        for (let year = 1; year <= timePeriod; year++) {
            // Calculate FV for this year's SIP
            // FV of SIP for 12 months = P * [ ( (1+i)^n - 1 ) / i ] * (1+i)
            // We need to accumulate this. 
            // Actually, a simpler way is to maintain a running balance.

            for (let month = 1; month <= 12; month++) {
                totalValue = (totalValue + currentMonthlyInvestment) * (1 + monthlyRate);
                totalInvested += currentMonthlyInvestment;
            }

            // Increase SIP amount for next year
            currentMonthlyInvestment = currentMonthlyInvestment * (1 + annualStepUp / 100);
        }

        // Calculate Regular SIP (0% step-up) for comparison
        let regularTotalValue = 0;
        const regularMonthlyInvestment = monthlyInvestment;
        for (let i = 0; i < timePeriod * 12; i++) {
            regularTotalValue = (regularTotalValue + regularMonthlyInvestment) * (1 + monthlyRate);
        }

        const returns = totalValue - totalInvested;
        const extraReturns = totalValue - regularTotalValue;

        return {
            invested: Math.round(totalInvested),
            returns: Math.round(returns),
            total: Math.round(totalValue),
            extraReturns: Math.round(extraReturns)
        };
    }, [monthlyInvestment, expectedReturn, timePeriod, annualStepUp]);

    const yearlyData = useMemo(() => {
        const data = [];
        let currentMonthlyInvestment = monthlyInvestment;
        let totalInvested = 0;
        let totalValue = 0;
        const monthlyRate = expectedReturn / 12 / 100;

        for (let year = 1; year <= timePeriod; year++) {
            for (let month = 1; month <= 12; month++) {
                totalValue = (totalValue + currentMonthlyInvestment) * (1 + monthlyRate);
                totalInvested += currentMonthlyInvestment;
            }

            data.push({
                year,
                invested: Math.round(totalInvested),
                value: Math.round(totalValue),
                returns: Math.round(totalValue - totalInvested),
                monthlySIP: Math.round(currentMonthlyInvestment)
            });

            currentMonthlyInvestment = currentMonthlyInvestment * (1 + annualStepUp / 100);
        }
        return data;
    }, [monthlyInvestment, expectedReturn, timePeriod, annualStepUp]);

    const handleReset = () => {
        setMonthlyInvestment(DEFAULT_MONTHLY_INVESTMENT);
        setExpectedReturn(DEFAULT_EXPECTED_RETURN);
        setTimePeriod(DEFAULT_TIME_PERIOD);
        setAnnualStepUp(DEFAULT_STEP_UP);
        setSliderKey(k => k + 1);
    };

    const formatCurrency = (value: number) => {
        if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
        if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
        return `₹${value.toLocaleString()}`;
    };

    const wealthGainedPercent = results.invested > 0 ? ((results.returns / results.invested) * 100).toFixed(1) : '0';

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Step-Up SIP Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>💰</Text><Text style={styles.cardTitle}>Monthly Investment</Text></View>
                    <EditableValue value={monthlyInvestment} onValueChange={setMonthlyInvestment} label="Monthly Investment" prefix="₹" min={500} max={100000} step={500} />
                    <Slider key={`mi-${sliderKey}`} style={styles.sliderTrack} minimumValue={500} maximumValue={100000} step={500} value={monthlyInvestment} onValueChange={setMonthlyInvestment} minimumTrackTintColor="#4CAF50" maximumTrackTintColor="#E5E7EB" thumbTintColor="#2C5F2D" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹500</Text><Text style={styles.sliderLabel}>₹1L</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>🚀</Text><Text style={styles.cardTitle}>Annual Step-Up</Text></View>
                    <EditableValue value={annualStepUp} onValueChange={setAnnualStepUp} label="Annual Step-Up" suffix="%" min={0} max={50} step={1} formatDisplay={(val: number) => `${val}%`} />
                    <Slider key={`su-${sliderKey}`} style={styles.sliderTrack} minimumValue={0} maximumValue={50} step={1} value={annualStepUp} onValueChange={setAnnualStepUp} minimumTrackTintColor="#4CAF50" maximumTrackTintColor="#E5E7EB" thumbTintColor="#2C5F2D" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>0%</Text><Text style={styles.sliderLabel}>50%</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>📈</Text><Text style={styles.cardTitle}>Expected Return Rate</Text></View>
                    <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return Rate" suffix="% p.a." min={1} max={30} step={0.5} formatDisplay={(val: number) => `${val}% p.a.`} />
                    <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={30} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#4CAF50" maximumTrackTintColor="#E5E7EB" thumbTintColor="#2C5F2D" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1%</Text><Text style={styles.sliderLabel}>30%</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>📅</Text><Text style={styles.cardTitle}>Investment Period</Text></View>
                    <EditableValue value={timePeriod} onValueChange={setTimePeriod} label="Investment Period" suffix=" Years" min={1} max={40} step={1} formatDisplay={(val: number) => `${val} Years`} />
                    <Slider key={`tp-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={40} step={1} value={timePeriod} onValueChange={setTimePeriod} minimumTrackTintColor="#4CAF50" maximumTrackTintColor="#E5E7EB" thumbTintColor="#2C5F2D" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1 Year</Text><Text style={styles.sliderLabel}>40 Years</Text></View>
                </View>

                <View style={[styles.card, styles.resultsCard]}>
                    <View style={styles.resultHeader}>
                        <Text style={styles.resultTitle}>Investment Summary</Text>
                        <Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" />
                    </View>
                    <View style={styles.breakdownContainer}>
                        <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#4CAF50' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Invested Amount</Text><Text style={styles.breakdownValue}>{formatCurrency(results.invested)}</Text></View></View>
                        <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#8BC34A' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Est. Returns</Text><Text style={[styles.breakdownValue, styles.greenText]}>+{formatCurrency(results.returns)}</Text></View></View>
                    </View>
                    <View style={styles.wealthGainContainer}><Text style={styles.wealthGainLabel}>Wealth Gained</Text><Text style={styles.wealthGainValue}>+{wealthGainedPercent}%</Text></View>
                    <View style={styles.totalContainer}><Text style={styles.totalLabel}>Total Value after {timePeriod} years</Text><Text style={styles.totalValue}>{formatCurrency(results.total)}</Text></View>

                    {results.extraReturns > 0 && (
                        <View style={styles.extraGainContainer}>
                            <Text style={styles.extraGainLabel}>🚀 Extra Returns vs Regular SIP</Text>
                            <Text style={styles.extraGainValue}>+{formatCurrency(results.extraReturns)}</Text>
                            <Text style={styles.extraGainSubtext}>(That's the power of stepping up!)</Text>
                        </View>
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Year-wise Growth</Text>
                    <View style={styles.yearTable}>
                        <View style={styles.yearTableHeader}><Text style={styles.yearTableHeaderText}>Year</Text><Text style={styles.yearTableHeaderText}>SIP Amount</Text><Text style={styles.yearTableHeaderText}>Value</Text></View>
                        {yearlyData.slice(0, 5).map((item) => (
                            <View key={item.year} style={styles.yearTableRow}>
                                <Text style={styles.yearTableCell}>{item.year}</Text>
                                <Text style={styles.yearTableCell}>{formatCurrency(item.monthlySIP)}/m</Text>
                                <Text style={styles.yearTableCell}>{formatCurrency(item.value)}</Text>
                            </View>
                        ))}
                        {timePeriod > 5 && (
                            <>
                                <View style={styles.yearTableRow}><Text style={styles.yearTableCellDots}>...</Text><Text style={styles.yearTableCellDots}>...</Text><Text style={styles.yearTableCellDots}>...</Text></View>
                                <View style={styles.yearTableRow}>
                                    <Text style={styles.yearTableCell}>{timePeriod}</Text>
                                    <Text style={styles.yearTableCell}>{formatCurrency(yearlyData[yearlyData.length - 1].monthlySIP)}/m</Text>
                                    <Text style={[styles.yearTableCell, styles.greenText]}>{formatCurrency(results.total)}</Text>
                                </View>
                            </>
                        )}
                    </View>
                </View>

                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}><Text style={styles.secondaryButtonText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('VirtualPortfolio' as never)}><Text style={styles.primaryButtonText}>Start Investing</Text></TouchableOpacity>
                </View>
                <View style={styles.disclaimer}><Text style={styles.disclaimerText}>📚 Step-Up SIP allows you to increase your SIP amount automatically every year, helping you beat inflation.</Text></View>
                <View style={styles.bottomPadding} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2C5F2D', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFFFFF' },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
    placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    cardIcon: { fontSize: 24, marginRight: 8 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editableValue: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
    sliderTrack: { width: '100%', height: 40 },
    sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 },
    sliderLabel: { fontSize: 12, color: '#7D7D7D' },
    resultsCard: { backgroundColor: '#E8F5E9', borderWidth: 2, borderColor: '#A5D6A7' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
    mascot: { width: 50, height: 50 },
    breakdownContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    breakdownItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    breakdownDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
    breakdownInfo: { flex: 1 },
    breakdownLabel: { fontSize: 12, color: '#7D7D7D' },
    breakdownValue: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
    greenText: { color: '#2C5F2D' },
    wealthGainContainer: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    wealthGainLabel: { fontSize: 14, color: '#7D7D7D' },
    wealthGainValue: { fontSize: 20, fontWeight: 'bold', color: '#4CAF50' },
    totalContainer: { backgroundColor: '#2C5F2D', padding: 20, borderRadius: 16, alignItems: 'center' },
    totalLabel: { fontSize: 14, color: '#A5D6A7', marginBottom: 6 },
    totalValue: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' },
    yearTable: { marginTop: 12 },
    yearTableHeader: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    yearTableHeaderText: { flex: 1, fontSize: 11, fontWeight: '600', color: '#7D7D7D', textAlign: 'center' },
    yearTableRow: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    yearTableCell: { flex: 1, fontSize: 12, color: '#1A1A1A', textAlign: 'center' },
    yearTableCellDots: { flex: 1, fontSize: 12, color: '#9CA3AF', textAlign: 'center' },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secondaryButton: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' },
    secondaryButtonText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    primaryButton: { flex: 1, backgroundColor: '#4CAF50', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
    primaryButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
    disclaimer: { backgroundColor: '#FFF9E6', marginHorizontal: 20, marginTop: 20, padding: 16, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: '#FFD700' },
    disclaimerText: { fontSize: 13, color: '#1A1A1A', textAlign: 'center' },
    bottomPadding: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' },
    modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' },
    modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
    modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: '#F5F5F5' },
    modalCancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    modalSaveButton: { backgroundColor: '#4CAF50' },
    modalSaveText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
    extraGainContainer: {
        backgroundColor: '#FFF8E1',
        marginTop: 16,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFD54F',
        borderStyle: 'dashed'
    },
    extraGainLabel: {
        fontSize: 14,
        color: '#F57F17',
        fontWeight: '600',
        marginBottom: 4
    },
    extraGainValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FF6F00'
    },
    extraGainSubtext: {
        fontSize: 11,
        color: '#FF8F00',
        marginTop: 2
    },
});
