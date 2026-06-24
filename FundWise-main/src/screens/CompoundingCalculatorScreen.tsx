import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_PRINCIPAL = 100000;
const DEFAULT_RATE = 12;
const DEFAULT_YEARS = 10;
const DEFAULT_FREQUENCY = 12;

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
            <TouchableOpacity onPress={handleOpen} style={styles.editable}>
                <Text style={styles.editText}>{displayValue}</Text>
            </TouchableOpacity>
            <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{label}</Text>
                        <View style={styles.modalInputRow}>
                            {prefix ? <Text style={styles.modalPrefix}>{prefix}</Text> : null}
                            <TextInput style={styles.modalInput} value={inputValue} onChangeText={setInputValue} keyboardType="numeric" autoFocus selectTextOnFocus />
                            {suffix ? <Text style={styles.modalSuffix}>{suffix}</Text> : null}
                        </View>
                        <View style={styles.modalBtns}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
                            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}><Text style={styles.saveText}>Save</Text></TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </>
    );
};

export default function CompoundingCalculatorScreen() {
    const navigation = useNavigation();
    const [principal, setPrincipal] = useState(DEFAULT_PRINCIPAL);
    const [rate, setRate] = useState(DEFAULT_RATE);
    const [years, setYears] = useState(DEFAULT_YEARS);
    const [frequency, setFrequency] = useState(DEFAULT_FREQUENCY);
    const [sliderKey, setSliderKey] = useState(0);

    const freqLabels: Record<number, string> = { 1: 'Annually', 4: 'Quarterly', 12: 'Monthly', 365: 'Daily' };

    const results = useMemo(() => {
        const amount = principal * Math.pow(1 + rate / 100 / frequency, frequency * years);
        const simpleInterest = principal * (1 + (rate / 100) * years);
        return {
            amount: Math.round(amount), interest: Math.round(amount - principal),
            simpleAmount: Math.round(simpleInterest), simpleInterest: Math.round(simpleInterest - principal),
            compoundingBenefit: Math.round(amount - simpleInterest),
        };
    }, [principal, rate, years, frequency]);

    const formatCurrency = (v: number) => v >= 10000000 ? `₹${(v / 10000000).toFixed(2)} Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
    const handleReset = () => { setPrincipal(DEFAULT_PRINCIPAL); setRate(DEFAULT_RATE); setYears(DEFAULT_YEARS); setFrequency(DEFAULT_FREQUENCY); setSliderKey(k => k + 1); };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Compounding Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scroll}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>💰 Principal Amount</Text>
                    <EditableValue value={principal} onValueChange={setPrincipal} label="Principal Amount" prefix="₹" min={10000} max={10000000} step={10000} />
                    <Slider key={`p-${sliderKey}`} style={styles.slider} minimumValue={10000} maximumValue={10000000} step={10000} value={principal} onValueChange={setPrincipal} minimumTrackTintColor="#00897B" thumbTintColor="#004D40" />
                </View>
                <View style={styles.row}>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Interest Rate</Text>
                        <EditableValue value={rate} onValueChange={setRate} label="Interest Rate" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(v: number) => `${v}%`} />
                        <Slider key={`r-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={25} step={0.5} value={rate} onValueChange={setRate} minimumTrackTintColor="#00897B" thumbTintColor="#004D40" />
                    </View>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Time Period</Text>
                        <EditableValue value={years} onValueChange={setYears} label="Time Period" suffix=" years" min={1} max={40} step={1} formatDisplay={(v: number) => `${v} yrs`} />
                        <Slider key={`y-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={40} step={1} value={years} onValueChange={setYears} minimumTrackTintColor="#00897B" thumbTintColor="#004D40" />
                    </View>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🔄 Compounding Frequency</Text>
                    <View style={styles.freqRow}>
                        {[1, 4, 12, 365].map(f => (
                            <TouchableOpacity key={f} style={[styles.freqBtn, frequency === f && styles.freqBtnActive]} onPress={() => setFrequency(f)}><Text style={[styles.freqBtnText, frequency === f && styles.freqBtnTextActive]}>{freqLabels[f]}</Text></TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View style={[styles.card, styles.resultsCard]}>
                    <Text style={styles.resultTitle}>📊 Power of Compounding</Text>
                    <View style={styles.compRow}><View style={styles.compItem}><Text style={styles.compLabel}>Simple Interest</Text><Text style={styles.compValue}>{formatCurrency(results.simpleAmount)}</Text></View><View style={styles.compItem}><Text style={styles.compLabel}>Compound Interest</Text><Text style={styles.compValueGreen}>{formatCurrency(results.amount)}</Text></View></View>
                    <View style={styles.benefitBox}><Text style={styles.benefitLabel}>Compounding Benefit ({freqLabels[frequency]})</Text><Text style={styles.benefitValue}>+{formatCurrency(results.compoundingBenefit)}</Text></View>
                    <View style={styles.totalBox}><Text style={styles.totalLabel}>Final Amount ({freqLabels[frequency]} compounding)</Text><Text style={styles.totalValue}>{formatCurrency(results.amount)}</Text></View>
                </View>
                <View style={styles.btns}>
                    <TouchableOpacity style={styles.secBtn} onPress={handleReset}><Text style={styles.secBtnText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.priBtn} onPress={() => navigation.navigate('CalculatorHub' as never)}><Text style={styles.priBtnText}>More Calculators</Text></TouchableOpacity>
                </View>
                <View style={{ height: 100 }} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#004D40', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFF' }, headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFF' }, placeholder: { width: 40 },
    scroll: { flex: 1 },
    card: { backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, elevation: 3 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 16 },
    editable: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editText: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' },
    slider: { width: '100%', height: 40 },
    row: { flexDirection: 'row', paddingHorizontal: 12, gap: 8 },
    halfCard: { flex: 1, backgroundColor: '#FFF', marginHorizontal: 8, marginTop: 16, padding: 16, borderRadius: 20, elevation: 3 },
    smallTitle: { fontSize: 12, color: '#7D7D7D', marginBottom: 8 },
    freqRow: { flexDirection: 'row', gap: 8 },
    freqBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: '#F5F5F5' },
    freqBtnActive: { backgroundColor: '#004D40' },
    freqBtnText: { fontSize: 11, color: '#666', fontWeight: '600' },
    freqBtnTextActive: { color: '#FFF' },
    resultsCard: { backgroundColor: '#E0F2F1', borderWidth: 2, borderColor: '#B2DFDB' },
    resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 },
    compRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    compItem: { flex: 1, backgroundColor: '#FFF', padding: 12, borderRadius: 12, alignItems: 'center' },
    compLabel: { fontSize: 11, color: '#7D7D7D' },
    compValue: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
    compValueGreen: { fontSize: 18, fontWeight: 'bold', color: '#004D40' },
    benefitBox: { backgroundColor: '#FFF', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
    benefitLabel: { fontSize: 12, color: '#7D7D7D' }, benefitValue: { fontSize: 24, fontWeight: 'bold', color: '#4CAF50' },
    totalBox: { backgroundColor: '#004D40', padding: 20, borderRadius: 16, alignItems: 'center' },
    totalLabel: { fontSize: 12, color: '#B2DFDB' }, totalValue: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
    btns: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secBtn: { flex: 1, backgroundColor: '#FFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' },
    secBtnText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    priBtn: { flex: 1, backgroundColor: '#00897B', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
    priBtnText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' },
    modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' },
    modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalBtns: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
    cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: '#F5F5F5' },
    cancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: '#00897B' },
    saveText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
});
