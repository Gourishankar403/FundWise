import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_GOAL_AMOUNT = 2000000;
const DEFAULT_YEARS_TO_GOAL = 10;
const DEFAULT_EXPECTED_RETURN = 12;
const DEFAULT_CURRENT_SAVINGS = 100000;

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

export default function GoalPlannerScreen() {
    const navigation = useNavigation();
    const [goalAmount, setGoalAmount] = useState(DEFAULT_GOAL_AMOUNT);
    const [yearsToGoal, setYearsToGoal] = useState(DEFAULT_YEARS_TO_GOAL);
    const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
    const [currentSavings, setCurrentSavings] = useState(DEFAULT_CURRENT_SAVINGS);
    const [sliderKey, setSliderKey] = useState(0);

    const results = useMemo(() => {
        const monthlyRate = expectedReturn / 12 / 100;
        const months = yearsToGoal * 12;
        const futureValueOfCurrentSavings = currentSavings * Math.pow(1 + expectedReturn / 100, yearsToGoal);
        const remainingGoal = Math.max(0, goalAmount - futureValueOfCurrentSavings);
        const sipMultiplier = (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
        const requiredMonthlySIP = remainingGoal / sipMultiplier;
        const totalInvestment = currentSavings + (requiredMonthlySIP * months);
        const totalReturns = goalAmount - totalInvestment;
        return {
            requiredMonthlySIP: Math.max(0, Math.round(requiredMonthlySIP)),
            futureValueOfCurrentSavings: Math.round(futureValueOfCurrentSavings),
            totalInvestment: Math.round(totalInvestment), totalReturns: Math.round(totalReturns),
            isAchievable: requiredMonthlySIP >= 0, alreadyAchieved: futureValueOfCurrentSavings >= goalAmount,
        };
    }, [goalAmount, yearsToGoal, expectedReturn, currentSavings]);

    const formatCurrency = (value: number) => { if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`; if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`; return `₹${value.toLocaleString()}`; };
    const handleReset = () => { setGoalAmount(DEFAULT_GOAL_AMOUNT); setYearsToGoal(DEFAULT_YEARS_TO_GOAL); setExpectedReturn(DEFAULT_EXPECTED_RETURN); setCurrentSavings(DEFAULT_CURRENT_SAVINGS); setSliderKey(k => k + 1); };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Goal Planner</Text>
                <View style={styles.placeholder} />
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>🎯</Text><Text style={styles.cardTitle}>Your Goal Amount</Text></View>
                    <EditableValue value={goalAmount} onValueChange={setGoalAmount} label="Goal Amount" prefix="₹" min={100000} max={50000000} step={100000} />
                    <Slider key={`ga-${sliderKey}`} style={styles.sliderTrack} minimumValue={100000} maximumValue={50000000} step={100000} value={goalAmount} onValueChange={setGoalAmount} minimumTrackTintColor="#9C27B0" maximumTrackTintColor="#E5E7EB" thumbTintColor="#7B1FA2" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹1L</Text><Text style={styles.sliderLabel}>₹5 Cr</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}>💰</Text><Text style={styles.cardTitle}>Current Savings</Text></View>
                    <EditableValue value={currentSavings} onValueChange={setCurrentSavings} label="Current Savings" prefix="₹" min={0} max={5000000} step={10000} />
                    <Slider key={`cs-${sliderKey}`} style={styles.sliderTrack} minimumValue={0} maximumValue={5000000} step={10000} value={currentSavings} onValueChange={setCurrentSavings} minimumTrackTintColor="#9C27B0" maximumTrackTintColor="#E5E7EB" thumbTintColor="#7B1FA2" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹0</Text><Text style={styles.sliderLabel}>₹50L</Text></View>
                </View>

                <View style={styles.rowContainer}>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Time to Goal</Text>
                        <EditableValue value={yearsToGoal} onValueChange={setYearsToGoal} label="Time to Goal" suffix=" years" min={1} max={30} step={1} formatDisplay={(val: number) => `${val} yrs`} />
                        <Slider key={`yg-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={30} step={1} value={yearsToGoal} onValueChange={setYearsToGoal} minimumTrackTintColor="#9C27B0" maximumTrackTintColor="#E5E7EB" thumbTintColor="#7B1FA2" />
                    </View>
                    <View style={[styles.card, styles.halfCard]}>
                        <Text style={styles.smallCardTitle}>Expected Return</Text>
                        <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(val: number) => `${val}%`} />
                        <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#9C27B0" maximumTrackTintColor="#E5E7EB" thumbTintColor="#7B1FA2" />
                    </View>
                </View>

                <View style={[styles.card, styles.resultsCard]}>
                    <View style={styles.resultHeader}><Text style={styles.resultTitle}>Your Investment Plan</Text><Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" /></View>
                    {results.alreadyAchieved ? (
                        <View style={styles.achievedContainer}><Text style={styles.achievedIcon}>🎉</Text><Text style={styles.achievedTitle}>Goal Already Achievable!</Text><Text style={styles.achievedText}>Your current savings of {formatCurrency(currentSavings)} will grow to {formatCurrency(results.futureValueOfCurrentSavings)} in {yearsToGoal} years!</Text></View>
                    ) : (
                        <>
                            <View style={styles.sipContainer}><Text style={styles.sipLabel}>Required Monthly SIP</Text><Text style={styles.sipValue}>{formatCurrency(results.requiredMonthlySIP)}</Text></View>
                            <View style={styles.breakdownContainer}>
                                <View style={styles.breakdownItem}><Text style={styles.breakdownLabel}>Current Savings Growth</Text><Text style={styles.breakdownValue}>{formatCurrency(results.futureValueOfCurrentSavings)}</Text></View>
                                <View style={styles.breakdownItem}><Text style={styles.breakdownLabel}>From Monthly SIP</Text><Text style={styles.breakdownValue}>{formatCurrency(goalAmount - results.futureValueOfCurrentSavings)}</Text></View>
                            </View>
                            <View style={styles.totalContainer}><Text style={styles.totalLabel}>You'll reach your goal of</Text><Text style={styles.totalValue}>{formatCurrency(goalAmount)}</Text><Text style={styles.totalSubLabel}>in {yearsToGoal} years</Text></View>
                        </>
                    )}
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
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#7B1FA2', paddingTop: 60, paddingBottom: 16, paddingHorizontal: 20 },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    backIcon: { fontSize: 24, color: '#FFFFFF' }, headerTitle: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' }, placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 16, padding: 20, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 }, cardIcon: { fontSize: 24, marginRight: 8 }, cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#F5F5F5', padding: 12, borderRadius: 12 },
    editableValue: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A' },
    sliderTrack: { width: '100%', height: 40 }, sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 }, sliderLabel: { fontSize: 12, color: '#7D7D7D' },
    rowContainer: { flexDirection: 'row', paddingHorizontal: 12, gap: 8 }, halfCard: { flex: 1, marginHorizontal: 8, padding: 16 }, smallCardTitle: { fontSize: 12, color: '#7D7D7D', marginBottom: 8 },
    resultsCard: { backgroundColor: '#F3E5F5', borderWidth: 2, borderColor: '#CE93D8' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' }, mascot: { width: 50, height: 50 },
    achievedContainer: { alignItems: 'center', padding: 20 }, achievedIcon: { fontSize: 48, marginBottom: 12 }, achievedTitle: { fontSize: 24, fontWeight: 'bold', color: '#4CAF50', marginBottom: 8 }, achievedText: { fontSize: 14, color: '#666', textAlign: 'center' },
    sipContainer: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16 }, sipLabel: { fontSize: 14, color: '#7D7D7D', marginBottom: 4 }, sipValue: { fontSize: 32, fontWeight: 'bold', color: '#7B1FA2' },
    breakdownContainer: { flexDirection: 'row', gap: 12, marginBottom: 16 }, breakdownItem: { flex: 1, backgroundColor: '#FFFFFF', padding: 12, borderRadius: 12 }, breakdownLabel: { fontSize: 11, color: '#7D7D7D', marginBottom: 4 }, breakdownValue: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
    totalContainer: { backgroundColor: '#7B1FA2', padding: 20, borderRadius: 16, alignItems: 'center' }, totalLabel: { fontSize: 14, color: '#E1BEE7', marginBottom: 4 }, totalValue: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' }, totalSubLabel: { fontSize: 12, color: '#E1BEE7', marginTop: 4 },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
    secondaryButton: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#E0E0E0' }, secondaryButtonText: { fontSize: 16, color: '#1A1A1A', fontWeight: '600' },
    primaryButton: { flex: 1, backgroundColor: '#9C27B0', paddingVertical: 16, borderRadius: 16, alignItems: 'center' }, primaryButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
    bottomPadding: { height: 100 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, fontWeight: '600', color: '#7D7D7D' }, modalInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', paddingVertical: 16, textAlign: 'center' }, modalSuffix: { fontSize: 16, color: '#7D7D7D' },
    modalHint: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' }, modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: '#F5F5F5' }, modalCancelText: { fontSize: 16, color: '#666', fontWeight: '600' },
    modalSaveButton: { backgroundColor: '#9C27B0' }, modalSaveText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },
});
