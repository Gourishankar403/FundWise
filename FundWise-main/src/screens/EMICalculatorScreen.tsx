import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_LOAN = 2500000;
const DEFAULT_RATE = 8.5;
const DEFAULT_TENURE = 20;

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

export default function EMICalculatorScreen() {
    const navigation = useNavigation();
    const [loan, setLoan] = useState(DEFAULT_LOAN);
    const [rate, setRate] = useState(DEFAULT_RATE);
    const [tenure, setTenure] = useState(DEFAULT_TENURE);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const r = rate / 12 / 100;
        const n = tenure * 12;
        const emi = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        const total = emi * n;
        const interest = total - loan;
        const principalPct = (loan / total) * 100;
        return { emi: Math.round(emi), total: Math.round(total), interest: Math.round(interest), principalPct: principalPct.toFixed(1) };
    }, [loan, rate, tenure]);

    const formatCurrency = (v: number) => v >= 10000000 ? `₹${(v / 10000000).toFixed(2)} Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
    const handleReset = () => { setLoan(DEFAULT_LOAN); setRate(DEFAULT_RATE); setTenure(DEFAULT_TENURE); setSliderKey(k => k + 1); };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>EMI Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scroll}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🏠 Loan Amount</Text>
                    <EditableValue value={loan} onValueChange={setLoan} label="Loan Amount" prefix="₹" min={100000} max={50000000} step={100000} />
                    <Slider key={`l-${sliderKey}`} style={styles.slider} minimumValue={100000} maximumValue={50000000} step={100000} value={loan} onValueChange={setLoan} minimumTrackTintColor="#FF5722" thumbTintColor="#E64A19" />
                </View>
                <View style={styles.row}>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Interest Rate</Text>
                        <EditableValue value={rate} onValueChange={setRate} label="Interest Rate" suffix="% p.a." min={5} max={25} step={0.1} formatDisplay={(v: number) => `${v.toFixed(1)}%`} />
                        <Slider key={`r-${sliderKey}`} style={styles.slider} minimumValue={5} maximumValue={25} step={0.1} value={rate} onValueChange={setRate} minimumTrackTintColor="#FF5722" thumbTintColor="#E64A19" />
                    </View>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Loan Tenure</Text>
                        <EditableValue value={tenure} onValueChange={setTenure} label="Tenure" suffix=" years" min={1} max={30} step={1} formatDisplay={(v: number) => `${v} yrs`} />
                        <Slider key={`t-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={30} step={1} value={tenure} onValueChange={setTenure} minimumTrackTintColor="#FF5722" thumbTintColor="#E64A19" />
                    </View>
                </View>
                <View style={[styles.card, styles.resultsCard]}>
                    <Text style={styles.resultTitle}>💳 EMI Breakdown</Text>
                    <View style={styles.emiBox}><Text style={styles.emiLabel}>Monthly EMI</Text><Text style={styles.emiValue}>{formatCurrency(results.emi)}</Text></View>
                    <View style={styles.barContainer}>
                        <View style={[styles.bar, { width: `${results.principalPct}%` as any, backgroundColor: '#4CAF50' }]} />
                        <View style={[styles.bar, { width: `${100 - parseFloat(results.principalPct)}%` as any, backgroundColor: '#FF5722' }]} />
                    </View>
                    <View style={styles.legendRow}>
                        <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: '#4CAF50' }]} /><Text style={styles.legendLabel}>Principal: {formatCurrency(loan)}</Text></View>
                        <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: '#FF5722' }]} /><Text style={styles.legendLabel}>Interest: {formatCurrency(results.interest)}</Text></View>
                    </View>
                    <View style={styles.totalBox}><Text style={styles.totalLabel}>Total Payment</Text><Text style={styles.totalValue}>{formatCurrency(results.total)}</Text></View>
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
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#E64A19', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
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
    resultsCard: { backgroundColor: '#FBE9E7', borderWidth: 2, borderColor: '#FFCCBC' },
    resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 },
    emiBox: { backgroundColor: '#FFF', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16 },
    emiLabel: { fontSize: 14, color: '#7D7D7D' }, emiValue: { fontSize: 32, fontWeight: 'bold', color: '#E64A19' },
    barContainer: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden', marginBottom: 12 },
    bar: { height: '100%' },
    legendRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    legendItem: { flexDirection: 'row', alignItems: 'center' },
    dot: { width: 12, height: 12, borderRadius: 6, marginRight: 6 },
    legendLabel: { fontSize: 12, color: '#666' },
    totalBox: { backgroundColor: '#E64A19', padding: 20, borderRadius: 16, alignItems: 'center' },
    totalLabel: { fontSize: 14, color: '#FFCCBC' }, totalValue: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
    btns: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secBtn: { flex: 1, backgroundColor: '#FFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' },
    secBtnText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    priBtn: { flex: 1, backgroundColor: '#FF5722', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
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
    saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: '#FF5722' },
    saveText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
});
