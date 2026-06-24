import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_AMOUNT = 100000;
const DEFAULT_INFLATION = 6;
const DEFAULT_YEARS = 20;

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

export default function InflationCalculatorScreen() {
    const navigation = useNavigation();
    const [amount, setAmount] = useState(DEFAULT_AMOUNT);
    const [inflation, setInflation] = useState(DEFAULT_INFLATION);
    const [years, setYears] = useState(DEFAULT_YEARS);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const futureValue = amount * Math.pow(1 + inflation / 100, years);
        const purchasingPower = amount / Math.pow(1 + inflation / 100, years);
        const erosion = amount - purchasingPower;
        const erosionPct = ((erosion / amount) * 100).toFixed(1);
        const sipToMaintain = (futureValue - amount) / (years * 12);
        return {
            futureValue: Math.round(futureValue), purchasingPower: Math.round(purchasingPower),
            erosion: Math.round(erosion), erosionPct, sipToMaintain: Math.round(sipToMaintain),
        };
    }, [amount, inflation, years]);

    const formatCurrency = (v: number) => v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
    const handleReset = () => { setAmount(DEFAULT_AMOUNT); setInflation(DEFAULT_INFLATION); setYears(DEFAULT_YEARS); setSliderKey(k => k + 1); };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Inflation Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scroll}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>💰 Current Amount</Text>
                    <EditableValue value={amount} onValueChange={setAmount} label="Current Amount" prefix="₹" min={10000} max={10000000} step={10000} />
                    <Slider key={`a-${sliderKey}`} style={styles.slider} minimumValue={10000} maximumValue={10000000} step={10000} value={amount} onValueChange={setAmount} minimumTrackTintColor="#FF9800" thumbTintColor="#E65100" />
                </View>
                <View style={styles.row}>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Inflation Rate</Text>
                        <EditableValue value={inflation} onValueChange={setInflation} label="Inflation Rate" suffix="% p.a." min={2} max={15} step={0.5} formatDisplay={(v: number) => `${v}%`} />
                        <Slider key={`inf-${sliderKey}`} style={styles.slider} minimumValue={2} maximumValue={15} step={0.5} value={inflation} onValueChange={setInflation} minimumTrackTintColor="#FF9800" thumbTintColor="#E65100" />
                    </View>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallTitle}>Time Period</Text>
                        <EditableValue value={years} onValueChange={setYears} label="Time Period" suffix=" years" min={1} max={40} step={1} formatDisplay={(v: number) => `${v} yrs`} />
                        <Slider key={`y-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={40} step={1} value={years} onValueChange={setYears} minimumTrackTintColor="#FF9800" thumbTintColor="#E65100" />
                    </View>
                </View>
                <View style={[styles.card, styles.resultsCard]}>
                    <Text style={styles.resultTitle}>📉 Inflation Impact</Text>
                    <View style={styles.compRow}>
                        <View style={styles.compItem}>
                            <Text style={styles.compLabel}>Today's Value</Text>
                            <Text style={styles.compValue}>{formatCurrency(amount)}</Text>
                        </View>
                        <Text style={styles.arrow}>→</Text>
                        <View style={styles.compItem}>
                            <Text style={styles.compLabel}>Future Worth</Text>
                            <Text style={styles.compValueRed}>{formatCurrency(results.purchasingPower)}</Text>
                        </View>
                    </View>
                    <View style={styles.erosionBox}>
                        <Text style={styles.erosionIcon}>📉</Text>
                        <View><Text style={styles.erosionLabel}>Purchasing Power Lost</Text><Text style={styles.erosionValue}>{formatCurrency(results.erosion)} ({results.erosionPct}%)</Text></View>
                    </View>
                    <View style={styles.costBox}>
                        <Text style={styles.costLabel}>What costs {formatCurrency(amount)} today will cost</Text>
                        <Text style={styles.costValue}>{formatCurrency(results.futureValue)}</Text>
                        <Text style={styles.costSubLabel}>in {years} years</Text>
                    </View>
                    <View style={styles.sipBox}>
                        <Text style={styles.sipIcon}>💡</Text>
                        <View><Text style={styles.sipLabel}>SIP to beat inflation</Text><Text style={styles.sipValue}>{formatCurrency(results.sipToMaintain)}/month</Text></View>
                    </View>
                </View>
                <View style={styles.btns}>
                    <TouchableOpacity style={styles.secBtn} onPress={handleReset}><Text style={styles.secBtnText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.priBtn} onPress={() => navigation.navigate('SIPCalculator' as never)}><Text style={styles.priBtnText}>Start SIP</Text></TouchableOpacity>
                </View>
                <View style={{ height: 100 }} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#E65100', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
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
    resultsCard: { backgroundColor: '#FFF3E0', borderWidth: 2, borderColor: '#FFE0B2' },
    resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 16 },
    compRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    compItem: { flex: 1, backgroundColor: '#FFF', padding: 12, borderRadius: 12, alignItems: 'center' },
    compLabel: { fontSize: 11, color: '#7D7D7D' },
    compValue: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
    compValueRed: { fontSize: 18, fontWeight: 'bold', color: '#F44336' },
    arrow: { fontSize: 24, color: '#7D7D7D', paddingHorizontal: 8 },
    erosionBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFEBEE', padding: 16, borderRadius: 12, marginBottom: 16 },
    erosionIcon: { fontSize: 24, marginRight: 12 },
    erosionLabel: { fontSize: 12, color: '#7D7D7D' },
    erosionValue: { fontSize: 18, fontWeight: 'bold', color: '#F44336' },
    costBox: { backgroundColor: '#E65100', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16 },
    costLabel: { fontSize: 12, color: '#FFE0B2', textAlign: 'center' },
    costValue: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginVertical: 4 },
    costSubLabel: { fontSize: 12, color: '#FFE0B2' },
    sipBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9', padding: 16, borderRadius: 12 },
    sipIcon: { fontSize: 24, marginRight: 12 },
    sipLabel: { fontSize: 12, color: '#7D7D7D' },
    sipValue: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
    btns: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secBtn: { flex: 1, backgroundColor: '#FFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' },
    secBtnText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    priBtn: { flex: 1, backgroundColor: '#FF9800', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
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
    saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: '#FF9800' },
    saveText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
});
