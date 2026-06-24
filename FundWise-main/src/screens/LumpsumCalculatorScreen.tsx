import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_INVESTMENT = 100000;
const DEFAULT_EXPECTED_RETURN = 12;
const DEFAULT_TIME_PERIOD = 10;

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

export default function LumpsumCalculatorScreen() {
    const navigation = useNavigation();
    const [investment, setInvestment] = useState(DEFAULT_INVESTMENT);
    const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
    const [timePeriod, setTimePeriod] = useState(DEFAULT_TIME_PERIOD);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const rate = expectedReturn / 100;
        const futureValue = investment * Math.pow(1 + rate, timePeriod);
        const returns = futureValue - investment;
        return { invested: investment, returns: Math.round(returns), total: Math.round(futureValue) };
    }, [investment, expectedReturn, timePeriod]);

    const handleReset = () => { setInvestment(DEFAULT_INVESTMENT); setExpectedReturn(DEFAULT_EXPECTED_RETURN); setTimePeriod(DEFAULT_TIME_PERIOD); setSliderKey(k => k + 1); };
    const formatCurrency = (value: number) => { if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`; if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`; return `₹${value.toLocaleString()}`; };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Lumpsum Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>💵</Text><Text style={styles.cardTitle}>One-Time Investment</Text></View>
                    <EditableValue value={investment} onValueChange={setInvestment} label="One-Time Investment" prefix="₹" min={10000} max={10000000} step={10000} />
                    <Slider key={`inv-${sliderKey}`} style={styles.sliderTrack} minimumValue={10000} maximumValue={10000000} step={10000} value={investment} onValueChange={setInvestment} minimumTrackTintColor="#5B9BD5" maximumTrackTintColor="#E5E7EB" thumbTintColor="#1E6BB8" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹10K</Text><Text style={styles.sliderLabel}>₹1 Cr</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>📈</Text><Text style={styles.cardTitle}>Expected Return Rate</Text></View>
                    <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return Rate" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(val: number) => `${val}% p.a.`} />
                    <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#5B9BD5" maximumTrackTintColor="#E5E7EB" thumbTintColor="#1E6BB8" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1%</Text><Text style={styles.sliderLabel}>25%</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>📅</Text><Text style={styles.cardTitle}>Investment Period</Text></View>
                    <EditableValue value={timePeriod} onValueChange={setTimePeriod} label="Investment Period" suffix=" Years" min={1} max={40} step={1} formatDisplay={(val: number) => `${val} Years`} />
                    <Slider key={`tp-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={40} step={1} value={timePeriod} onValueChange={setTimePeriod} minimumTrackTintColor="#5B9BD5" maximumTrackTintColor="#E5E7EB" thumbTintColor="#1E6BB8" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1 Year</Text><Text style={styles.sliderLabel}>40 Years</Text></View>
                </View>

                <View style={[styles.card, styles.resultsCard]}>
                    <View style={styles.resultHeader}>
                        <Text style={styles.resultTitle}>Investment Summary</Text>
                        <Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" />
                    </View>
                    <View style={styles.breakdownContainer}>
                        <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#5B9BD5' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Invested Amount</Text><Text style={styles.breakdownValue}>{formatCurrency(results.invested)}</Text></View></View>
                        <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#4CAF50' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Est. Returns</Text><Text style={[styles.breakdownValue, styles.greenText]}>+{formatCurrency(results.returns)}</Text></View></View>
                    </View>
                    <View style={styles.wealthGainContainer}><Text style={styles.wealthGainLabel}>Growth Multiple</Text><Text style={styles.wealthGainValue}>{results.invested > 0 ? (results.total / results.invested).toFixed(2) : 0}x</Text></View>
                    <View style={styles.totalContainer}><Text style={styles.totalLabel}>Total Value after {timePeriod} years</Text><Text style={styles.totalValue}>{formatCurrency(results.total)}</Text></View>
                </View>

                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}><Text style={styles.secondaryButtonText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('VirtualPortfolio' as never)}><Text style={styles.primaryButtonText}>Start Investing</Text></TouchableOpacity>
                </View>
                <View style={styles.disclaimer}><Text style={styles.disclaimerText}>📚 For learning purposes only. Actual returns may vary.</Text></View>
                <View style={styles.bottomPadding} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#1E6BB8', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFFFFF' }, headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' }, placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, cardIcon: { fontSize: 24, marginRight: 8 }, cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editableValue: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
    sliderTrack: { width: '100%', height: 40 }, sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 }, sliderLabel: { fontSize: 12, color: '#7D7D7D' },
    resultsCard: { backgroundColor: '#E3F2FD', borderWidth: 2, borderColor: '#90CAF9' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, mascot: { width: 50, height: 50 },
    breakdownContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }, breakdownItem: { flexDirection: 'row', alignItems: 'center', flex: 1 }, breakdownDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 }, breakdownInfo: { flex: 1 }, breakdownLabel: { fontSize: 12, color: '#7D7D7D' }, breakdownValue: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' }, greenText: { color: '#2C5F2D' },
    wealthGainContainer: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, wealthGainLabel: { fontSize: 14, color: '#7D7D7D' }, wealthGainValue: { fontSize: 20, fontWeight: 'bold', color: '#1E6BB8' },
    totalContainer: { backgroundColor: '#1E6BB8', padding: 20, borderRadius: 16, alignItems: 'center' }, totalLabel: { fontSize: 14, color: '#90CAF9', marginBottom: 6 }, totalValue: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secondaryButton: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' }, secondaryButtonText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    primaryButton: { flex: 1, backgroundColor: '#5B9BD5', paddingVertical: 16, borderRadius: 16, alignItems: 'center' }, primaryButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
    disclaimer: { backgroundColor: '#FFF9E6', marginHorizontal: 20, marginTop: 20, padding: 16, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: '#FFD700' }, disclaimerText: { fontSize: 13, color: '#1A1A1A', textAlign: 'center' },
    bottomPadding: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' }, modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' }, modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' }, modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: '#F5F5F5' }, modalCancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    modalSaveButton: { backgroundColor: '#5B9BD5' }, modalSaveText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
});
