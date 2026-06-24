import React, { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform , Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_LOAN = 2500000;
const DEFAULT_RATE = 8.5;
const DEFAULT_TENURE = 20;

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

export default function EMICalculatorScreen() {
  const navigation = useNavigation();
  const [loan, setLoan] = useState(DEFAULT_LOAN);
  const [rate, setRate] = useState(DEFAULT_RATE);
  const [tenure, setTenure] = useState(DEFAULT_TENURE);
  const [sliderKey, setSliderKey] = useState(0);

  const results = useMemo(() =>{
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const emi = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - loan;
    const principalPct = (loan / total) * 100;
    return { emi: Math.round(emi), total: Math.round(total), interest: Math.round(interest), principalPct: principalPct.toFixed(1) };
  }, [loan, rate, tenure]);

  const formatCurrency = (v: number) =>v >= 10000000 ? `₹${(v / 10000000).toFixed(2)} Cr` : v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
  const handleReset = () =>{ setLoan(DEFAULT_LOAN); setRate(DEFAULT_RATE); setTenure(DEFAULT_TENURE); setSliderKey(k =>k + 1); };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>EMI Calculator</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
      <ScrollView style={styles.scroll}>
        <View style={styles.inputsWrapper}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Loan Amount</Text>
          <EditableValue value={loan} onValueChange={setLoan} label="Loan Amount" prefix="₹" min={100000} max={50000000} step={100000} />
          <Slider key={`l-${sliderKey}`} style={styles.slider} minimumValue={100000} maximumValue={50000000} step={100000} value={loan} onValueChange={setLoan} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
        </View>
        <View style={styles.row}>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Interest Rate</Text>
            <EditableValue value={rate} onValueChange={setRate} label="Interest Rate" suffix="% p.a." min={5} max={25} step={0.1} formatDisplay={(v: number) =>`${v.toFixed(1)}%`} />
            <Slider key={`r-${sliderKey}`} style={styles.slider} minimumValue={5} maximumValue={25} step={0.1} value={rate} onValueChange={setRate} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Loan Tenure</Text>
            <EditableValue value={tenure} onValueChange={setTenure} label="Tenure" suffix=" years" min={1} max={30} step={1} formatDisplay={(v: number) =>`${v} yrs`} />
            <Slider key={`t-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={30} step={1} value={tenure} onValueChange={setTenure} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
        </View>
        </View>

        <View style={styles.resultsCard}>
          <Text style={styles.resultTitle}>EMI Breakdown</Text>
          <View style={styles.emiBox}><Text style={styles.emiLabel}>Monthly EMI</Text><Text style={styles.emiValue}>{formatCurrency(results.emi)}</Text></View>
          <View style={styles.barContainer}>
            <View style={[styles.bar, { width: `${results.principalPct}%` as any, backgroundColor: '#3B82F6' }]} />
            <View style={[styles.bar, { width: `${100 - parseFloat(results.principalPct)}%` as any, backgroundColor: '#FF9800' }]} />
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: '#3B82F6' }]} /><Text style={styles.legendLabel}>Principal: {formatCurrency(loan)}</Text></View>
            <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: '#FF9800' }]} /><Text style={styles.legendLabel}>Interest: {formatCurrency(results.interest)}</Text></View>
          </View>
          <View style={styles.totalBox}><Text style={styles.totalLabel}>Total Payment</Text><Text style={styles.totalValue}>{formatCurrency(results.total)}</Text></View>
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
  card: { marginHorizontal: 20, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24, marginBottom: 20,  shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 8 },
  editable: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', padding: 4, marginTop: 8, marginBottom: 8 },
  editText: { fontSize: 24, ...FONTS.bodyBold, color: '#FFF' },
  slider: { width: '100%', height: 40 },
  row: { flexDirection: 'row', paddingHorizontal: 20, gap: 16 },
  halfCard: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 24, borderRadius: 24, elevation: 3 },
  smallTitle: { fontSize: 14, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 8 },
  resultsCard: { marginHorizontal: 20, marginBottom: 20, backgroundColor: 'rgba(13, 155, 106, 0.1)', borderWidth: 1.5, borderColor: 'rgba(13, 155, 106, 0.2)', padding: 24, borderRadius: 24 },
  resultTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#0D9B6A', marginBottom: 16 },
  emiBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 20, borderRadius: 24, alignItems: 'center', marginBottom: 16 },
  emiLabel: { fontSize: 14, color: '#FFF' }, emiValue: { fontSize: 32, ...FONTS.bodyBold, color: '#FFF' },
  barContainer: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden', marginBottom: 16 },
  bar: { height: '100%' },
  legendRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, gap: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  legendLabel: { fontSize: 13, color: '#0D9B6A', ...FONTS.bodyBold },
  totalBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 20, borderRadius: 24, alignItems: 'center' },
  totalLabel: { fontSize: 14, color: '#FFF', ...FONTS.bodyMedium }, totalValue: { fontSize: 28, ...FONTS.bodyBold, color: '#FFF' },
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
  cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
  cancelText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
  saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  saveText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
});

