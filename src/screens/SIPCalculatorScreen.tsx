import React, { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_MONTHLY_INVESTMENT = 5000;
const DEFAULT_EXPECTED_RETURN = 12;
const DEFAULT_TIME_PERIOD = 10;

const EditableValue = ({ value, onValueChange, label, prefix = '', suffix = '', min, max, step = 1, formatDisplay }: any) =>{
 const [modalVisible, setModalVisible] = useState(false);
 const [inputValue, setInputValue] = useState(value.toString());
 const handleOpen = () =>{ setInputValue(value.toString()); setModalVisible(true); };
 const handleSave = () =>{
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
   <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() =>setModalVisible(false)}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
     <View style={styles.modalContent}>
      <Text style={styles.modalTitle}>{label}</Text>
      <View style={styles.modalInputContainer}>
       {prefix ? <Text style={styles.modalPrefix}>{prefix}</Text>: null}
       <TextInput style={styles.modalInput} value={inputValue} onChangeText={setInputValue} keyboardType="numeric" autoFocus selectTextOnFocus />
       {suffix ? <Text style={styles.modalSuffix}>{suffix}</Text>: null}
      </View>
      <Text style={styles.modalHint}>Range: {prefix}{min.toLocaleString()}{suffix} - {prefix}{max.toLocaleString()}{suffix}</Text>
      <View style={styles.modalButtons}>
       <TouchableOpacity style={[styles.modalButton, styles.modalCancelButton]} onPress={() =>setModalVisible(false)}><Text style={styles.modalCancelText}>Cancel</Text></TouchableOpacity>
       <TouchableOpacity style={[styles.modalButton, styles.modalSaveButton]} onPress={handleSave}><Text style={styles.modalSaveText}>Save</Text></TouchableOpacity>
      </View>
     </View>
    </KeyboardAvoidingView>
   </Modal>
  </>
 );
};

export default function SIPCalculatorScreen() {
 const navigation = useNavigation();
 const [monthlyInvestment, setMonthlyInvestment] = useState(DEFAULT_MONTHLY_INVESTMENT);
 const [expectedReturn, setExpectedReturn] = useState(DEFAULT_EXPECTED_RETURN);
 const [timePeriod, setTimePeriod] = useState(DEFAULT_TIME_PERIOD);
 const [sliderKey, setSliderKey] = useState(0);

 const results = useMemo(() =>{
  const monthlyRate = expectedReturn / 12 / 100;
  const months = timePeriod * 12;
  const invested = monthlyInvestment * months;
  const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const returns = futureValue - invested;
  return { invested: Math.round(invested), returns: Math.round(returns), total: Math.round(futureValue) };
 }, [monthlyInvestment, expectedReturn, timePeriod]);

 const yearlyData = useMemo(() =>{
  const data = [];
  const monthlyRate = expectedReturn / 12 / 100;
  for (let year = 1; year <= timePeriod; year++) {
   const months = year * 12;
   const invested = monthlyInvestment * months;
   const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
   data.push({ year, invested: Math.round(invested), value: Math.round(futureValue), returns: Math.round(futureValue - invested) });
  }
  return data;
 }, [monthlyInvestment, expectedReturn, timePeriod]);

 const handleReset = () =>{
  setMonthlyInvestment(DEFAULT_MONTHLY_INVESTMENT);
  setExpectedReturn(DEFAULT_EXPECTED_RETURN);
  setTimePeriod(DEFAULT_TIME_PERIOD);
  setSliderKey(k =>k + 1);
 };

 const formatCurrency = (value: number) =>{
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
  return `₹${value.toLocaleString()}`;
 };

 const wealthGainedPercent = results.invested >0 ? ((results.returns / results.invested) * 100).toFixed(1) : '0';

 return (
  <SafeAreaView style={styles.container}>
   <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>SIP Calculator</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
   <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
    <View style={styles.inputsWrapper}>
        <View style={styles.card}>
     <View style={styles.cardHeader}><Text style={styles.cardIcon}><Ionicons name="cash-outline" size={18} color="#FFF" /></Text><Text style={styles.cardTitle}>Monthly Investment</Text></View>
     <EditableValue value={monthlyInvestment} onValueChange={setMonthlyInvestment} label="Monthly Investment" prefix="₹" min={500} max={100000} step={500} />
     <Slider key={`mi-${sliderKey}`} style={styles.sliderTrack} minimumValue={500} maximumValue={100000} step={500} value={monthlyInvestment} onValueChange={setMonthlyInvestment} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
     <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹500</Text><Text style={styles.sliderLabel}>₹1L</Text></View>
    </View>

    <View style={styles.card}>
     <View style={styles.cardHeader}><Text style={styles.cardIcon}><Ionicons name="trending-up" size={18} color="#FFF" /></Text><Text style={styles.cardTitle}>Expected Return Rate</Text></View>
     <EditableValue value={expectedReturn} onValueChange={setExpectedReturn} label="Expected Return Rate" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(val: number) =>`${val}% p.a.`} />
     <Slider key={`er-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={25} step={0.5} value={expectedReturn} onValueChange={setExpectedReturn} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
     <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1%</Text><Text style={styles.sliderLabel}>25%</Text></View>
    </View>

    <View style={styles.card}>
     <View style={styles.cardHeader}><Text style={styles.cardIcon}></Text><Text style={styles.cardTitle}>Investment Period</Text></View>
     <EditableValue value={timePeriod} onValueChange={setTimePeriod} label="Investment Period" suffix=" Years" min={1} max={40} step={1} formatDisplay={(val: number) =>`${val} Years`} />
     <Slider key={`tp-${sliderKey}`} style={styles.sliderTrack} minimumValue={1} maximumValue={40} step={1} value={timePeriod} onValueChange={setTimePeriod} minimumTrackTintColor="#3B82F6" maximumTrackTintColor="rgba(255, 255, 255, 0.6)" thumbTintColor="#FFF" />
     <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>1 Year</Text><Text style={styles.sliderLabel}>40 Years</Text></View>
    </View>

    </View>

        <View style={[styles.card, styles.resultsCard]}>
     <View style={styles.resultHeader}>
      <Text style={styles.resultTitle}>Investment Summary</Text>
      <Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascot} resizeMode="contain" />
     </View>
     <View style={styles.breakdownContainer}>
      <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#3B82F6' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Invested Amount</Text><Text style={styles.breakdownValue}>{formatCurrency(results.invested)}</Text></View></View>
      <View style={styles.breakdownItem}><View style={[styles.breakdownDot, { backgroundColor: '#3B82F6' }]} /><View style={styles.breakdownInfo}><Text style={styles.breakdownLabel}>Est. Returns</Text><Text style={[styles.breakdownValue, styles.greenText]}>+{formatCurrency(results.returns)}</Text></View></View>
     </View>
     <View style={styles.wealthGainContainer}><Text style={styles.wealthGainLabel}>Wealth Gained</Text><Text style={styles.wealthGainValue}>+{wealthGainedPercent}%</Text></View>
     <View style={styles.totalContainer}><Text style={styles.totalLabel}>Total Value after {timePeriod} years</Text><Text style={styles.totalValue}>{formatCurrency(results.total)}</Text></View>
    </View>

    <View style={styles.card}>
     <Text style={styles.cardTitle}>Year-wise Growth</Text>
     <View style={styles.yearTable}>
      <View style={styles.yearTableHeader}><Text style={styles.yearTableHeaderText}>Year</Text><Text style={styles.yearTableHeaderText}>Invested</Text><Text style={styles.yearTableHeaderText}>Value</Text><Text style={styles.yearTableHeaderText}>Returns</Text></View>
      {yearlyData.slice(0, 5).map((item) =>(
       <View key={item.year} style={styles.yearTableRow}><Text style={styles.yearTableCell}>{item.year}</Text><Text style={styles.yearTableCell}>{formatCurrency(item.invested)}</Text><Text style={styles.yearTableCell}>{formatCurrency(item.value)}</Text><Text style={[styles.yearTableCell, styles.greenText]}>{formatCurrency(item.returns)}</Text></View>
      ))}
      {timePeriod >5 && (<><View style={styles.yearTableRow}><Text style={styles.yearTableCellDots}>...</Text><Text style={styles.yearTableCellDots}>...</Text><Text style={styles.yearTableCellDots}>...</Text><Text style={styles.yearTableCellDots}>...</Text></View><View style={styles.yearTableRow}><Text style={styles.yearTableCell}>{timePeriod}</Text><Text style={styles.yearTableCell}>{formatCurrency(results.invested)}</Text><Text style={styles.yearTableCell}>{formatCurrency(results.total)}</Text><Text style={[styles.yearTableCell, styles.greenText]}>{formatCurrency(results.returns)}</Text></View></>)}
     </View>
    </View>

    <View style={styles.actionButtons}>
     <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}><Text style={styles.secondaryButtonText}>Reset</Text></TouchableOpacity>
     <TouchableOpacity style={styles.primaryButton} onPress={() =>navigation.navigate('VirtualPortfolio' as never)}><Text style={styles.primaryButtonText}>Start Investing</Text></TouchableOpacity>
    </View>
    <View style={styles.disclaimer}><Text style={styles.disclaimerText}><Ionicons name="book-outline" size={18} color="#0D9B6A" /> For learning purposes only. Actual returns may vary.</Text></View>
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
 
 
 headerTitle: {  ...FONTS.bodyMedium, color: '#FFF' , ...FONTS.headingBold, fontSize: 20 },
 placeholder: { width: 40 },
 scrollView: { flex: 1 },
 inputsWrapper: { backgroundColor: 'transparent', borderRadius: 24, padding: 16, marginBottom: 24,  },
  card: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24, marginBottom: 20,  shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
 cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
 cardIcon: { fontSize: 24, marginRight: 8 },
 cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF' },
  editableValueContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16,  },
 editableValue: { fontSize: 36, ...FONTS.headingBold, color: '#FFFFFF', opacity: 1, textShadowColor: 'rgba(255, 255, 255, 0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
 sliderTrack: { width: '100%', height: 40 },
 sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 },
 sliderLabel: { fontSize: 16, ...FONTS.bodyBold, color: '#FFFFFF', opacity: 1 },
 resultsCard: { marginHorizontal: 16, borderRadius: 16, padding: 20, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
 resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
 resultTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF' },
 mascot: { width: 50, height: 50 },
 breakdownContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
 breakdownItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
 breakdownDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
 breakdownInfo: { flex: 1 },
 breakdownLabel: { fontSize: 12, color: '#FFF' },
 breakdownValue: { fontSize: 16, ...FONTS.bodyBold, color: '#FFF' },
 greenText: { color: '#FFF' },
 wealthGainContainer: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
 wealthGainLabel: { fontSize: 14, color: '#FFF' },
 wealthGainValue: { fontSize: 20, ...FONTS.bodyBold, color: '#FFF' },
 totalContainer: { backgroundColor: 'transparent', padding: 20, borderRadius: 24, alignItems: 'center' },
 totalLabel: { fontSize: 14, color: '#FFF', marginBottom: 6 },
 totalValue: { fontSize: 28, ...FONTS.bodyBold, color: '#FFF' },
 yearTable: { marginTop: 12 , borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)', borderRadius: 16, paddingBottom: 8 },
 yearTableHeader: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1.5, borderBottomColor: 'rgba(255, 255, 255, 0.4)' },
 yearTableHeaderText: { flex: 1, fontSize: 11, ...FONTS.bodyMedium, color: '#FFF', textAlign: 'center' },
 yearTableRow: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1.5, borderBottomColor: 'rgba(255, 255, 255, 0.4)' },
 yearTableCell: { flex: 1, fontSize: 12, color: '#FFF', textAlign: 'center' },
 yearTableCellDots: { flex: 1, fontSize: 12, color: '#FFF', textAlign: 'center' },
 actionButtons: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
 secondaryButton: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' },
 secondaryButtonText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
 primaryButton: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' },
 primaryButtonText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
  disclaimer: { backgroundColor: 'rgba(13, 155, 106, 0.1)', borderWidth: 1.5, borderColor: 'rgba(13, 155, 106, 0.2)', marginHorizontal: 20, marginTop: 20, padding: 16, borderRadius: 24 },
  disclaimerText: { fontSize: 13, color: '#0D9B6A', textAlign: 'center', fontWeight: 'bold' },
 bottomPadding: { height: 150 },
 modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
 modalContent: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 24, padding: 24, width: '85%', alignItems: 'center' },
 modalTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginBottom: 20 },
 modalInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, paddingHorizontal: 16, width: '100%' },
 modalPrefix: { fontSize: 20, ...FONTS.bodyMedium, color: '#FFF' },
 modalInput: { flex: 1, fontSize: 24, ...FONTS.bodyBold, color: '#FFF', paddingVertical: 16, textAlign: 'center' },
 modalSuffix: { fontSize: 16, color: '#FFF' },
 modalHint: { fontSize: 12, color: '#FFF', marginTop: 8 },
 modalButtons: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
 modalButton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
 modalCancelButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16 },
 modalCancelText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
 modalSaveButton: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
 modalSaveText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
});

