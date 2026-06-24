import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_CURRENT_AGE = 30;
const DEFAULT_RETIREMENT_AGE = 60;
const DEFAULT_MONTHLY_EXPENSE = 50000;
const DEFAULT_EXPECTED_RETURN = 10;
const DEFAULT_INFLATION_RATE = 6;
const DEFAULT_LIFE_EXPECTANCY = 85;

const EditableValue = ({ value, onValueChange, label, prefix = '', suffix = '', min, max, step = 1, formatDisplay, compact = false }: any) => {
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
            <TouchableOpacity onPress={handleOpen} style={[styles.editableValueContainer, compact && styles.compactEditableValue]}>
                <Text style={[styles.editableValue, compact && styles.compactText]}>{displayValue}</Text>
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

export default function RetirementCalculatorScreen() {
    const navigation = useNavigation();
    const [currentAge, setCurrentAge] = useState(DEFAULT_CURRENT_AGE);
    const [retirementAge, setRetirementAge] = useState(DEFAULT_RETIREMENT_AGE);
    const [monthlyExpense, setMonthlyExpense] = useState(DEFAULT_MONTHLY_EXPENSE);
    const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
    const [inflationRate, setInflationRate] = useState(DEFAULT_INFLATION_RATE);
    const [lifeExpectancy, setLifeExpectancy] = useState(DEFAULT_LIFE_EXPECTANCY);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const yearsToRetirement = retirementAge - currentAge;
        const yearsInRetirement = lifeExpectancy - retirementAge;
        const futureMonthlyExpense = monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetirement);
        const annualExpenseAtRetirement = futureMonthlyExpense * 12;
        const realReturnRate = (expectedReturn - inflationRate) / 100;
        let corpusNeeded;
        if (realReturnRate > 0) { corpusNeeded = annualExpenseAtRetirement * ((1 - Math.pow(1 + realReturnRate, -yearsInRetirement)) / realReturnRate); }
        else { corpusNeeded = annualExpenseAtRetirement * yearsInRetirement; }
        const monthlyRate = expectedReturn / 12 / 100;
        const months = yearsToRetirement * 12;
        const sipMultiplier = (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
        const requiredMonthlySIP = corpusNeeded / sipMultiplier;
        return { yearsToRetirement, yearsInRetirement, futureMonthlyExpense: Math.round(futureMonthlyExpense), corpusNeeded: Math.round(corpusNeeded), requiredMonthlySIP: Math.round(requiredMonthlySIP) };
    }, [currentAge, retirementAge, monthlyExpense, expectedReturn, inflationRate, lifeExpectancy]);

    const formatCurrency = (v: number) => { if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)} Cr`; if (v >= 100000) return `₹${(v / 100000).toFixed(2)} L`; return `₹${v.toLocaleString()}`; };
    const handleReset = () => { setCurrentAge(DEFAULT_CURRENT_AGE); setRetirementAge(DEFAULT_RETIREMENT_AGE); setMonthlyExpense(DEFAULT_MONTHLY_EXPENSE); setExpectedReturn(DEFAULT_EXPECTED_RETURN); setInflationRate(DEFAULT_INFLATION_RATE); setLifeExpectancy(DEFAULT_LIFE_EXPECTANCY); setSliderKey(k => k + 1); };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Retirement Calculator</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.rowContainer}>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Current Age</Text>
                        <EditableValue value={currentAge} onValueChange={setCurrentAge} label="Current Age" suffix=" years" min={20} max={55} step={1} formatDisplay={(v: number) => `${v} yrs`} compact />
                        <Slider key={`ca-${sliderKey}`} style={styles.sliderTrack} minimumValue={20} maximumValue={55} step={1} value={currentAge} onValueChange={setCurrentAge} minimumTrackTintColor="#EF5350" maximumTrackTintColor="#E5E7EB" thumbTintColor="#C62828" />
                    </View>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Retirement Age</Text>
                        <EditableValue value={retirementAge} onValueChange={setRetirementAge} label="Retirement Age" suffix=" years" min={45} max={70} step={1} formatDisplay={(v: number) => `${v} yrs`} compact />
                        <Slider key={`ra-${sliderKey}`} style={styles.sliderTrack} minimumValue={45} maximumValue={70} step={1} value={retirementAge} onValueChange={setRetirementAge} minimumTrackTintColor="#EF5350" maximumTrackTintColor="#E5E7EB" thumbTintColor="#C62828" />
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>💸</Text><Text style={styles.cardTitle}>Current Monthly Expenses</Text></View>
                    <EditableValue value={monthlyExpense} onValueChange={setMonthlyExpense} label="Monthly Expenses" prefix="₹" min={10000} max={500000} step={5000} />
                    <Slider key={`me-${sliderKey}`} style={styles.sliderTrack} minimumValue={10000} maximumValue={500000} step={5000} value={monthlyExpense} onValueChange={setMonthlyExpense} minimumTrackTintColor="#EF5350" maximumTrackTintColor="#E5E7EB" thumbTintColor="#C62828" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹10K</Text><Text style={styles.sliderLabel}>₹5L</Text></View>
                </View>

                <View style={styles.rowContainer}>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Expected Return</Text>
                        <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return" suffix="% p.a." min={5} max={25} step={0.5} formatDisplay={(v: number) => `${v}%`} compact />
                        <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={5} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#4CAF50" maximumTrackTintColor="#E5E7EB" thumbTintColor="#2E7D32" />
                    </View>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Inflation Rate</Text>
                        <EditableValue value={inflationRate} onValueChange={setInflationRate} label="Inflation Rate" suffix="% p.a." min={3} max={10} step={0.5} formatDisplay={(v: number) => `${v}%`} compact />
                        <Slider key={`ir-${sliderKey}`} style={styles.sliderTrack} minimumValue={3} maximumValue={10} step={0.5} value={inflationRate} onValueChange={setInflationRate} minimumTrackTintColor="#FF9800" maximumTrackTintColor="#E5E7EB" thumbTintColor="#E65100" />
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>🏥</Text><Text style={styles.cardTitle}>Life Expectancy</Text></View>
                    <EditableValue value={lifeExpectancy} onValueChange={setLifeExpectancy} label="Life Expectancy" suffix=" years" min={70} max={100} step={1} formatDisplay={(v: number) => `${v} years`} />
                    <Slider key={`le-${sliderKey}`} style={styles.sliderTrack} minimumValue={70} maximumValue={100} step={1} value={lifeExpectancy} onValueChange={setLifeExpectancy} minimumTrackTintColor="#EF5350" maximumTrackTintColor="#E5E7EB" thumbTintColor="#C62828" />
                </View>

                <View style={[styles.card, styles.resultsCard]}>
                    <View style={styles.resultHeader}><Text style={styles.resultTitle}>Retirement Plan</Text><Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" /></View>
                    <View style={styles.timelineContainer}>
                        <View style={styles.timelineItem}><Text style={styles.timelineValue}>{results.yearsToRetirement}</Text><Text style={styles.timelineLabel}>Years to Retirement</Text></View>
                        <View style={styles.timelineDivider} />
                        <View style={styles.timelineItem}><Text style={styles.timelineValue}>{results.yearsInRetirement}</Text><Text style={styles.timelineLabel}>Years in Retirement</Text></View>
                    </View>
                    <View style={styles.futureExpenseContainer}><Text style={styles.futureExpenseLabel}>Monthly Expense at Retirement</Text><Text style={styles.futureExpenseValue}>{formatCurrency(results.futureMonthlyExpense)}</Text><Text style={styles.futureExpenseNote}>Adjusted for {inflationRate}% inflation</Text></View>
                    <View style={styles.corpusContainer}><Text style={styles.corpusLabel}>Retirement Corpus Needed</Text><Text style={styles.corpusValue}>{formatCurrency(results.corpusNeeded)}</Text></View>
                    <View style={styles.sipContainer}><Text style={styles.sipLabel}>Start Monthly SIP of</Text><Text style={styles.sipValue}>{formatCurrency(results.requiredMonthlySIP)}</Text></View>
                </View>

                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}><Text style={styles.secondaryButtonText}>Reset</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('SIPCalculator' as never)}><Text style={styles.primaryButtonText}>Start SIP</Text></TouchableOpacity>
                </View>
                <View style={styles.bottomPadding} />
            </ScrollView>
            <BottomNav active="Calculator" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#C62828', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFF' }, headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFF' }, placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, cardIcon: { fontSize: 24, marginRight: 8 }, cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editableValue: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
    compactEditableValue: { padding: 8, marginBottom: 8 }, compactText: { fontSize: 20 },
    sliderTrack: { width: '100%', height: 40 }, sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 }, sliderLabel: { fontSize: 12, color: '#7D7D7D' },
    rowContainer: { flexDirection: 'row', paddingHorizontal: 12, gap: 8 }, halfCard: { flex: 1, marginHorizontal: 8, padding: 16 }, smallCardTitle: { fontSize: 12, color: '#7D7D7D', marginBottom: 8 },
    resultsCard: { backgroundColor: '#FFEBEE', borderWidth: 2, borderColor: '#FFCDD2' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, mascot: { width: 50, height: 50 },
    timelineContainer: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 16 }, timelineItem: { flex: 1, alignItems: 'center' }, timelineValue: { fontSize: 28, fontWeight: 'bold', color: '#C62828' }, timelineLabel: { fontSize: 12, color: '#7D7D7D', marginTop: 4, textAlign: 'center' }, timelineDivider: { width: 1, backgroundColor: '#E0E0E0', marginHorizontal: 16 },
    futureExpenseContainer: { backgroundColor: '#FFF', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'center' }, futureExpenseLabel: { fontSize: 12, color: '#7D7D7D' }, futureExpenseValue: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginVertical: 4 }, futureExpenseNote: { fontSize: 11, color: '#FF9800' },
    corpusContainer: { backgroundColor: '#C62828', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16 }, corpusLabel: { fontSize: 14, color: '#FFCDD2', marginBottom: 4 }, corpusValue: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
    sipContainer: { backgroundColor: '#4CAF50', padding: 16, borderRadius: 16, alignItems: 'center' }, sipLabel: { fontSize: 14, color: '#C8E6C9', marginBottom: 4 }, sipValue: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secondaryButton: { flex: 1, backgroundColor: '#FFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' }, secondaryButtonText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    primaryButton: { flex: 1, backgroundColor: '#EF5350', paddingVertical: 16, borderRadius: 16, alignItems: 'center' }, primaryButtonText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
    bottomPadding: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' }, modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' }, modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' }, modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: '#F5F5F5' }, modalCancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    modalSaveButton: { backgroundColor: '#EF5350' }, modalSaveText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
});
