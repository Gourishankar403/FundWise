import React, { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform , Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_PRINCIPAL = 100000;
const DEFAULT_RATE = 12;
const DEFAULT_YEARS = 10;
const DEFAULT_FREQUENCY = 12;

const EditableValue = ({ value, onValueChange, label, prefix = '', suffix = '', min, max, step = 1, formatDisplay }: any) =>{
  const [modalVisible, setModalVisible] = useState(false);
  const [inputValue, setInputValue] = useState(value.toString());
  const handleOpen = () =>{ setInputValue(value.toString()); setModalVisible(true); };
  const handleSave = () =>{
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
      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() =>setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{label}</Text>
            <View style={styles.modalInputRow}>
              {prefix ? <Text style={styles.modalPrefix}>{prefix}</Text>: null}
              <TextInput style={styles.modalInput} value={inputValue} onChangeText={setInputValue} keyboardType="numeric" autoFocus selectTextOnFocus />
              {suffix ? <Text style={styles.modalSuffix}>{suffix}</Text>: null}
            </View>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() =>setModalVisible(false)}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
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

  const freqLabels: Record<number, string>= { 1: 'Annually', 4: 'Quarterly', 12: 'Monthly', 365: 'Daily' };

  const results = useMemo(() =>{
    const amount = principal * Math.pow(1 + rate / 100 / frequency, frequency * years);
    const simpleInterest = principal * (1 + (rate / 100) * years);
    return {
      amount: Math.round(amount), interest: Math.round(amount - principal),
      simpleAmount: Math.round(simpleInterest), simpleInterest: Math.round(simpleInterest - principal),
      compoundingBenefit: Math.round(amount - simpleInterest),
    };
  }, [principal, rate, years, frequency]);

  const formatCurrency = (v: number) =>v >= 10000000 ? `₹${(v / 10000000).toFixed(2)} Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
  const handleReset = () =>{ setPrincipal(DEFAULT_PRINCIPAL); setRate(DEFAULT_RATE); setYears(DEFAULT_YEARS); setFrequency(DEFAULT_FREQUENCY); setSliderKey(k =>k + 1); };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Compounding Calculator</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
      <ScrollView style={styles.scroll}>
        <View style={styles.inputsWrapper}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}><Ionicons name="cash-outline" size={18} color="#FFF" />Principal Amount</Text>
          <EditableValue value={principal} onValueChange={setPrincipal} label="Principal Amount" prefix="₹" min={10000} max={10000000} step={10000} />
          <Slider key={`p-${sliderKey}`} style={styles.slider} minimumValue={10000} maximumValue={10000000} step={10000} value={principal} onValueChange={setPrincipal} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
        </View>
        <View style={styles.row}>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Interest Rate</Text>
            <EditableValue value={rate} onValueChange={setRate} label="Interest Rate" suffix="% p.a." min={1} max={25} step={0.5} formatDisplay={(v: number) =>`${v}%`} />
            <Slider key={`r-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={25} step={0.5} value={rate} onValueChange={setRate} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Time Period</Text>
            <EditableValue value={years} onValueChange={setYears} label="Time Period" suffix=" years" min={1} max={40} step={1} formatDisplay={(v: number) =>`${v} yrs`} />
            <Slider key={`y-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={40} step={1} value={years} onValueChange={setYears} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Compounding Frequency</Text>
          <View style={styles.freqRow}>
            {[1, 4, 12, 365].map(f =>(
              <TouchableOpacity key={f} style={[styles.freqBtn, frequency === f && styles.freqBtnActive]} onPress={() =>setFrequency(f)}><Text style={[styles.freqBtnText, frequency === f && styles.freqBtnTextActive]}>{freqLabels[f]}</Text></TouchableOpacity>
            ))}
          </View>
        </View>
        </View>

        <View style={[styles.card, styles.resultsCard]}>
          <Text style={styles.resultTitle}><Ionicons name="bar-chart-outline" size={18} color="#FFF" />Power of Compounding</Text>
          <View style={styles.compRow}><View style={styles.compItem}><Text style={styles.compLabel}>Simple Interest</Text><Text style={styles.compValue}>{formatCurrency(results.simpleAmount)}</Text></View><View style={styles.compItem}><Text style={styles.compLabel}>Compound Interest</Text><Text style={styles.compValueGreen}>{formatCurrency(results.amount)}</Text></View></View>
          <View style={styles.benefitBox}><Text style={styles.benefitLabel}>Compounding Benefit ({freqLabels[frequency]})</Text><Text style={styles.benefitValue}>+{formatCurrency(results.compoundingBenefit)}</Text></View>
          <View style={styles.totalBox}><Text style={styles.totalLabel}>Final Amount ({freqLabels[frequency]} compounding)</Text><Text style={styles.totalValue}>{formatCurrency(results.amount)}</Text></View>
        </View>
        <View style={styles.btns}>
          <TouchableOpacity style={styles.secBtn} onPress={handleReset}><Text style={styles.secBtnText}>Reset</Text></TouchableOpacity>
          <TouchableOpacity style={styles.priBtn} onPress={() =>navigation.navigate('CalculatorHub' as never)}><Text style={styles.priBtnText}>More Calculators</Text></TouchableOpacity>
        </View>
        <View style={{ height: 150 }} />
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
  
   headerTitle: {  ...FONTS.bodyMedium, color: '#FFF' , ...FONTS.headingBold, fontSize: 20 }, placeholder: { width: 40 },
  scroll: { flex: 1 },
  inputsWrapper: { backgroundColor: 'transparent', borderRadius: 24, padding: 16, marginBottom: 24,  },
  card: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24, marginBottom: 16,  shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 16 },
  editable: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', padding: 4, marginTop: 8, marginBottom: 8 },
  editText: { fontSize: 24, ...FONTS.bodyBold, color: '#FFF' },
  slider: { width: '100%', height: 40 },
  row: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  halfCard: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 24, borderRadius: 24, elevation: 3 },
  smallTitle: { fontSize: 12, color: '#FFF', marginBottom: 8 },
  freqRow: { flexDirection: 'row', gap: 8 },
  freqBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16 },
  freqBtnActive: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  freqBtnText: { fontSize: 11, color: '#FFF', ...FONTS.bodyMedium },
  freqBtnTextActive: { color: '#FFF' },
  resultsCard: { marginHorizontal: 16, borderRadius: 24, padding: 24, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  resultTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginBottom: 16 },
  compRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  compItem: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 12, alignItems: 'center' },
  compLabel: { fontSize: 11, color: '#FFF' },
  compValue: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF' },
  compValueGreen: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF' },
  benefitBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  benefitLabel: { fontSize: 12, color: '#FFF' }, benefitValue: { fontSize: 24, ...FONTS.bodyBold, color: '#FFF' },
  totalBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 20, borderRadius: 24, alignItems: 'center' },
  totalLabel: { fontSize: 12, color: '#FFF' }, totalValue: { fontSize: 28, ...FONTS.bodyBold, color: '#FFF' },
  btns: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20 },
  secBtn: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' },
  secBtnText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
  priBtn: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 16, borderRadius: 24, alignItems: 'center' },
  priBtnText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 24, padding: 24, width: '85%', alignItems: 'center' },
  modalTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginBottom: 20 },
  modalInputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, paddingHorizontal: 16, width: '100%' },
  modalPrefix: { fontSize: 20, ...FONTS.bodyMedium, color: '#FFF' },
  modalInput: { flex: 1, fontSize: 24, ...FONTS.bodyBold, color: '#FFF', paddingVertical: 16, textAlign: 'center' },
  modalSuffix: { fontSize: 16, color: '#FFF' },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
  cancelBtn: { flex: 1, paddingVertical: 14, alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16 },
  cancelText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
  saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  saveText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
});

