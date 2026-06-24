import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_TOTAL_INVESTMENT = 5000000;
const DEFAULT_MONTHLY_WITHDRAWAL = 30000;
const DEFAULT_EXPECTED_RETURN = 8;

const EditableValue = ({ value, onValueChange, label, prefix = '', suffix = '', min, max, step = 1, formatDisplay }: any) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [inputValue, setInputValue] = useState(value.toString());
    const handleOpen = () => { setInputValue(value.toString()); setModalVisible(true); };
    const handleSave = () => {
        let v = parseFloat(inputValue.replace(/,/g, ''));
        if (isNaN(v)) v = min; v = Math.max(min, Math.min(max, v)); v = Math.round(v / step) * step;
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

export default function SWPCalculatorScreen() {
    const navigation = useNavigation();
    const [totalInvestment, setTotalInvestment] = useState(DEFAULT_TOTAL_INVESTMENT);
    const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(DEFAULT_MONTHLY_WITHDRAWAL);
    const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const monthlyRate = expectedReturn / 12 / 100;
        const monthlyReturns = totalInvestment * monthlyRate;
        if (monthlyWithdrawal <= monthlyReturns) {
            return { months: Infinity, years: Infinity, finalValue: totalInvestment, totalWithdrawal: Infinity, isPerpetual: true, remainingMonths: 0 };
        }
        let balance = totalInvestment; let months = 0; let totalWithdrawn = 0;
        while (balance > 0 && months < 600) {
            balance = balance * (1 + monthlyRate) - monthlyWithdrawal; totalWithdrawn += monthlyWithdrawal; months++;
            if (balance < 0) { totalWithdrawn += balance; break; }
        }
        return { months, years: Math.floor(months / 12), remainingMonths: months % 12, finalValue: Math.max(0, Math.round(balance)), totalWithdrawal: Math.round(totalWithdrawn), isPerpetual: false };
    }, [totalInvestment, monthlyWithdrawal, expectedReturn]);

    const handleReset = () => { setTotalInvestment(DEFAULT_TOTAL_INVESTMENT); setMonthlyWithdrawal(DEFAULT_MONTHLY_WITHDRAWAL); setExpectedReturn(DEFAULT_EXPECTED_RETURN); setSliderKey(k => k + 1); };
    const formatCurrency = (value: number) => { if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`; if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`; return `₹${value.toLocaleString()}`; };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>SWP Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>💰</Text><Text style={styles.cardTitle}>Total Investment Corpus</Text></View>
                    <EditableValue value={totalInvestment} onValueChange={setTotalInvestment} label="Total Investment Corpus" prefix="₹" min={500000} max={50000000} step={100000} />
                    <Slider key={`ti-${sliderKey}`} style={styles.sliderTrack} minimumValue={500000} maximumValue={50000000} step={100000} value={totalInvestment} onValueChange={setTotalInvestment} minimumTrackTintColor="#FF9800" maximumTrackTintColor="#E5E7EB" thumbTintColor="#E65100" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹5L</Text><Text style={styles.sliderLabel}>₹5 Cr</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>🏧</Text><Text style={styles.cardTitle}>Monthly Withdrawal</Text></View>
                    <EditableValue value={monthlyWithdrawal} onValueChange={setMonthlyWithdrawal} label="Monthly Withdrawal" prefix="₹" min={5000} max={500000} step={5000} />
                    <Slider key={`mw-${sliderKey}`} style={styles.sliderTrack} minimumValue={5000} maximumValue={500000} step={5000} value={monthlyWithdrawal} onValueChange={setMonthlyWithdrawal} minimumTrackTintColor="#FF9800" maximumTrackTintColor="#E5E7EB" thumbTintColor="#E65100" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹5K</Text><Text style={styles.sliderLabel}>₹5L</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>📈</Text><Text style={styles.cardTitle}>Expected Return Rate</Text></View>
                    <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return Rate" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(val: number) => `${val}% p.a.`} />
                    <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#FF9800" maximumTrackTintColor="#E5E7EB" thumbTintColor="#E65100" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1%</Text><Text style={styles.sliderLabel}>25%</Text></View>
                </View>

                <View style={[styles.card, styles.resultsCard]}>
                    <View style={styles.resultHeader}><Text style={styles.resultTitle}>Withdrawal Plan</Text><Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" /></View>
                    {results.isPerpetual ? (
                        <View style={styles.perpetualContainer}><Text style={styles.perpetualIcon}>♾️</Text><Text style={styles.perpetualTitle}>Perpetual Income!</Text><Text style={styles.perpetualText}>Your corpus will generate more returns than your withdrawal, lasting forever!</Text></View>
                    ) : (
                        <>
                            <View style={styles.durationContainer}><Text style={styles.durationLabel}>Your corpus will last</Text><Text style={styles.durationValue}>{results.years} years {results.remainingMonths} months</Text></View>
                            <View style={styles.statsRow}>
                                <View style={styles.statItem}><Text style={styles.statLabel}>Total Withdrawn</Text><Text style={styles.statValue}>{formatCurrency(results.totalWithdrawal)}</Text></View>
                                <View style={styles.statItem}><Text style={styles.statLabel}>Monthly Income</Text><Text style={[styles.statValue, styles.orangeText]}>{formatCurrency(monthlyWithdrawal)}</Text></View>
                            </View>
                        </>
                    )}
                    <View style={styles.suggestionContainer}><Text style={styles.suggestionIcon}>💡</Text><Text style={styles.suggestionText}>{results.isPerpetual ? `You can safely withdraw up to ${formatCurrency(Math.floor(totalInvestment * expectedReturn / 100 / 12))} monthly!` : `For perpetual income, limit withdrawal to ${formatCurrency(Math.floor(totalInvestment * expectedReturn / 100 / 12))} monthly.`}</Text></View>
                </View>

                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}><Text style={styles.secondaryButtonText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('CalculatorHub' as never)}><Text style={styles.primaryButtonText}>More Calculators</Text></TouchableOpacity>
                </View>
                <View style={styles.bottomPadding} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#E65100', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFFFFF' }, headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' }, placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, cardIcon: { fontSize: 24, marginRight: 8 }, cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editableValue: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
    sliderTrack: { width: '100%', height: 40 }, sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 }, sliderLabel: { fontSize: 12, color: '#7D7D7D' },
    resultsCard: { backgroundColor: '#FFF3E0', borderWidth: 2, borderColor: '#FFE0B2' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, mascot: { width: 50, height: 50 },
    perpetualContainer: { alignItems: 'center', padding: 20 }, perpetualIcon: { fontSize: 48, marginBottom: 12 }, perpetualTitle: { fontSize: 24, fontWeight: 'bold', color: '#4CAF50', marginBottom: 8 }, perpetualText: { fontSize: 14, color: '#666', textAlign: 'center' },
    durationContainer: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 }, durationLabel: { fontSize: 14, color: '#7D7D7D', marginBottom: 4 }, durationValue: { fontSize: 24, fontWeight: 'bold', color: '#E65100' },
    statsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 }, statItem: { flex: 1, backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12 }, statLabel: { fontSize: 12, color: '#7D7D7D', marginBottom: 4 }, statValue: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }, orangeText: { color: '#E65100' },
    suggestionContainer: { flexDirection: 'row', backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12, alignItems: 'center' }, suggestionIcon: { fontSize: 20, marginRight: 8 }, suggestionText: { flex: 1, fontSize: 13, color: '#666' },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secondaryButton: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' }, secondaryButtonText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    primaryButton: { flex: 1, backgroundColor: '#FF9800', paddingVertical: 16, borderRadius: 16, alignItems: 'center' }, primaryButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
    bottomPadding: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' }, modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' }, modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' }, modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: '#F5F5F5' }, modalCancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    modalSaveButton: { backgroundColor: '#FF9800' }, modalSaveText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
});
