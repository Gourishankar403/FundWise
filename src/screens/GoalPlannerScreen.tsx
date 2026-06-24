import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';

const DEFAULT_GOAL_AMOUNT = 2000000;
const DEFAULT_YEARS_TO_GOAL = 10;
const DEFAULT_EXPECTED_RETURN = 12;
const DEFAULT_CURRENT_SAVINGS = 100000;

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
            <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Goal Planner</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.disclaimer}><Text style={styles.disclaimerText}><Ionicons name="book-outline" size={18} color="#0D9B6A" /> For learning purposes only.</Text></View>
                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}><Ionicons name="flag-outline" size={24} color="#FFF" /></Text><Text style={styles.cardTitle}>Your Goal Amount</Text></View>
                    <EditableValue value={goalAmount} onValueChange={setGoalAmount} label="Goal Amount" prefix="₹" min={100000} max={50000000} step={100000} />
                    <Slider key={`ga-${sliderKey}`} style={styles.sliderTrack} minimumValue={100000} maximumValue={50000000} step={100000} value={goalAmount} onValueChange={setGoalAmount} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹1L</Text><Text style={styles.sliderLabel}>₹5 Cr</Text></View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}><Text style={styles.cardIcon}><Ionicons name="wallet-outline" size={24} color="#FFF" /></Text><Text style={styles.cardTitle}>Current Savings</Text></View>
                    <EditableValue value={currentSavings} onValueChange={setCurrentSavings} label="Current Savings" prefix="₹" min={0} max={5000000} step={10000} />
                    <Slider key={`cs-${sliderKey}`} style={styles.sliderTrack} minimumValue={0} maximumValue={5000000} step={10000} value={currentSavings} onValueChange={setCurrentSavings} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
                    <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹0</Text><Text style={styles.sliderLabel}>₹50L</Text></View>
                </View>

                <View style={styles.rowContainer}>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallCardTitle}>Time to Goal</Text>
                        <EditableValue value={yearsToGoal} onValueChange={setYearsToGoal} label="Time to Goal" suffix=" years" min={1} max={30} step={1} formatDisplay={(val: number) => `${val} yrs`} compact />
                        <Slider key={`yg-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={30} step={1} value={yearsToGoal} onValueChange={setYearsToGoal} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
                    </View>
                    <View style={styles.halfCard}>
                        <Text style={styles.smallCardTitle}>Expected Return</Text>
                        <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(val: number) => `${val}%`} compact />
                        <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
                    </View>
                </View>

                <View style={styles.resultsCard}>
                    <View style={styles.resultHeader}><Text style={styles.resultTitle}>Your Investment Plan</Text><Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" /></View>
                    {results.alreadyAchieved ? (
                        <View style={styles.achievedContainer}><View style={{marginBottom: 12}}><Ionicons name="trophy-outline" size={48} color="#FFD700" /></View><Text style={styles.achievedTitle}>Goal Already Achievable!</Text><Text style={styles.achievedText}>Your current savings of {formatCurrency(currentSavings)} will grow to {formatCurrency(results.futureValueOfCurrentSavings)} in {yearsToGoal} years!</Text></View>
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
    headerWrapper: { paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 10 : 40, paddingBottom: 20 },
    headerCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },
    container: { flex: 1, backgroundColor: '#D6EFE0' },
    headerTitle: { fontSize: 20, ...FONTS.headingBold, color: '#FFFFFF' }, placeholder: { width: 40 },
    scrollView: { flex: 1 },
    card: { marginHorizontal: 20, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 }, cardIcon: { fontSize: 24, marginRight: 8 }, cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF' },
    editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 8, marginBottom: 8 },
    editableValue: { fontSize: 36, ...FONTS.headingBold, color: '#FFFFFF', opacity: 1 },
    compactEditableValue: { padding: 4, marginBottom: 0 },
    compactText: { fontSize: 24 },
    sliderTrack: { width: '100%', height: 40 }, sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 }, sliderLabel: { fontSize: 16, ...FONTS.bodyBold, color: '#FFFFFF', opacity: 1 },
    rowContainer: { flexDirection: 'row', paddingHorizontal: 20, gap: 16, marginBottom: 12 }, halfCard: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24 }, smallCardTitle: { fontSize: 14, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 4 },
    resultsCard: { marginHorizontal: 20, marginBottom: 12, borderRadius: 24, padding: 20, backgroundColor: 'rgba(13, 155, 106, 0.1)', borderWidth: 1.5, borderColor: 'rgba(13, 155, 106, 0.2)' },
    resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, resultTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#0D9B6A' }, mascot: { width: 50, height: 50 },
    achievedContainer: { alignItems: 'center', padding: 20, backgroundColor: 'rgba(13, 155, 106, 0.2)', borderRadius: 20 }, achievedIcon: { marginBottom: 12 }, achievedTitle: { fontSize: 24, ...FONTS.headingBold, color: '#0D9B6A', marginBottom: 8, textAlign: 'center' }, achievedText: { fontSize: 14, color: '#0D9B6A', textAlign: 'center', ...FONTS.bodyMedium },
    disclaimer: { backgroundColor: 'rgba(13, 155, 106, 0.1)', borderWidth: 1.5, borderColor: 'rgba(13, 155, 106, 0.2)', marginHorizontal: 20, marginTop: 20, marginBottom: 20, padding: 16, borderRadius: 24 },
    disclaimerText: { fontSize: 13, color: '#0D9B6A', textAlign: 'center', fontWeight: 'bold' },
    sipContainer: { backgroundColor: 'rgba(13, 155, 106, 0.2)', padding: 16, borderRadius: 16, alignItems: 'center', marginBottom: 16 }, sipLabel: { fontSize: 14, color: '#0D9B6A', marginBottom: 4, ...FONTS.bodyMedium }, sipValue: { fontSize: 32, ...FONTS.bodyBold, color: '#0D9B6A' },
    breakdownContainer: { flexDirection: 'row', gap: 12, marginBottom: 16 }, breakdownItem: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.2)', padding: 12, borderRadius: 16, alignItems: 'center' }, breakdownLabel: { fontSize: 12, color: '#0D9B6A', marginBottom: 4, textAlign: 'center', ...FONTS.bodyMedium }, breakdownValue: { fontSize: 16, ...FONTS.bodyBold, color: '#0D9B6A', textAlign: 'center' },
    totalContainer: { backgroundColor: 'rgba(13, 155, 106, 0.2)', padding: 16, borderRadius: 16, alignItems: 'center' }, totalLabel: { fontSize: 14, color: '#0D9B6A', marginBottom: 4, ...FONTS.bodyMedium }, totalValue: { fontSize: 28, ...FONTS.bodyBold, color: '#0D9B6A' }, totalSubLabel: { fontSize: 12, color: '#0D9B6A', marginTop: 4, ...FONTS.bodyMedium },
    actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 4 },
    secondaryButton: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' }, secondaryButtonText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
    primaryButton: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' }, primaryButtonText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
    bottomPadding: { height: 150 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 24, padding: 24, width: '85%', alignItems: 'center' },
    modalTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginBottom: 20 },
    modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, paddingHorizontal: 16, width: '100%' },
    modalPrefix: { fontSize: 20, ...FONTS.bodyMedium, color: '#FFF' }, modalInput: { flex: 1, fontSize: 24, ...FONTS.bodyBold, color: '#FFF', paddingVertical: 16, textAlign: 'center' }, modalSuffix: { fontSize: 16, color: '#FFF' },
    modalHint: { fontSize: 12, color: '#FFF', marginTop: 8 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' }, modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    modalCancelButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16 }, modalCancelText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
    modalSaveButton: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' }, modalSaveText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
});
