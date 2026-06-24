import React, { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform , Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_AMOUNT = 100000;
const DEFAULT_INFLATION = 6;
const DEFAULT_YEARS = 20;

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

export default function InflationCalculatorScreen() {
  const navigation = useNavigation();
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [inflation, setInflation] = useState(DEFAULT_INFLATION);
  const [years, setYears] = useState(DEFAULT_YEARS);
  const [sliderKey, setSliderKey] = useState(0);

  const results = useMemo(() =>{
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

  const formatCurrency = (v: number) =>v >= 100000 ? `₹${(v / 100000).toFixed(2)} L` : `₹${v.toLocaleString()}`;
  const handleReset = () =>{ setAmount(DEFAULT_AMOUNT); setInflation(DEFAULT_INFLATION); setYears(DEFAULT_YEARS); setSliderKey(k =>k + 1); };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Inflation Calculator</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
      <ScrollView style={styles.scroll}>
        <View style={styles.inputsWrapper}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}><Ionicons name="cash-outline" size={18} color="#FFF" />Current Amount</Text>
          <EditableValue value={amount} onValueChange={setAmount} label="Current Amount" prefix="₹" min={10000} max={10000000} step={10000} />
          <Slider key={`a-${sliderKey}`} style={styles.slider} minimumValue={10000} maximumValue={10000000} step={10000} value={amount} onValueChange={setAmount} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
        </View>
        <View style={styles.row}>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Inflation Rate</Text>
            <EditableValue value={inflation} onValueChange={setInflation} label="Inflation Rate" suffix="% p.a." min={2} max={15} step={0.5} formatDisplay={(v: number) =>`${v}%`} />
            <Slider key={`inf-${sliderKey}`} style={styles.slider} minimumValue={2} maximumValue={15} step={0.5} value={inflation} onValueChange={setInflation} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
          <View style={styles.halfCard}>
            <Text style={styles.smallTitle}>Time Period</Text>
            <EditableValue value={years} onValueChange={setYears} label="Time Period" suffix=" years" min={1} max={40} step={1} formatDisplay={(v: number) =>`${v} yrs`} />
            <Slider key={`y-${sliderKey}`} style={styles.slider} minimumValue={1} maximumValue={40} step={1} value={years} onValueChange={setYears} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          </View>
        </View>
        </View>

        <View style={styles.resultsCard}>
          <Text style={styles.resultTitle}><Ionicons name="trending-down" size={18} color="#0D9B6A" /> Inflation Impact</Text>
          <View style={styles.compRow}>
            <View style={styles.compItem}>
              <Text style={styles.compLabel}>Today's Value</Text>
              <Text style={styles.compValue}>{formatCurrency(amount)}</Text>
            </View>
            <Ionicons name="arrow-forward" size={24} color="#0D9B6A" style={{ marginHorizontal: 8 }} />
            <View style={styles.compItem}>
              <Text style={styles.compLabel}>Future Worth</Text>
              <Text style={styles.compValueRed}>{formatCurrency(results.purchasingPower)}</Text>
            </View>
          </View>
          <View style={styles.erosionBox}>
            <Text style={styles.erosionIcon}><Ionicons name="trending-down" size={18} color="#FFF" /></Text>
            <View><Text style={styles.erosionLabel}>Purchasing Power Lost</Text><Text style={styles.erosionValue}>{formatCurrency(results.erosion)} ({results.erosionPct}%)</Text></View>
          </View>
          <View style={styles.costBox}>
            <Text style={styles.costLabel}>What costs {formatCurrency(amount)} today will cost</Text>
            <Text style={styles.costValue}>{formatCurrency(results.futureValue)}</Text>
            <Text style={styles.costSubLabel}>in {years} years</Text>
          </View>
          <View style={styles.sipBox}>
            <Text style={styles.sipIcon}><Ionicons name="bulb-outline" size={18} color="#FFF" /></Text>
            <View><Text style={styles.sipLabel}>SIP to beat inflation</Text><Text style={styles.sipValue}>{formatCurrency(results.sipToMaintain)}/month</Text></View>
          </View>
        </View>
        <View style={styles.btns}>
          <TouchableOpacity style={styles.secBtn} onPress={handleReset}><Text style={styles.secBtnText}>Reset</Text></TouchableOpacity>
          <TouchableOpacity style={styles.priBtn} onPress={() =>navigation.navigate('SIPCalculator' as never)}><Text style={styles.priBtnText}>Start SIP</Text></TouchableOpacity>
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
  card: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 24, padding: 24, marginBottom: 12,  shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 12 },
  editable: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 4, backgroundColor: 'transparent', padding: 4 },
  editText: { fontSize: 24, ...FONTS.bodyBold, color: '#FFF', opacity: 1 },
  slider: { width: '100%', height: 40 },
  row: { flexDirection: 'row', paddingHorizontal: 12, gap: 12 },
  halfCard: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 24, borderRadius: 24, elevation: 3, alignItems: 'center' },
  smallTitle: { fontSize: 13, color: '#FFF', ...FONTS.bodyMedium, marginBottom: 4, opacity: 1 },
  resultsCard: { marginHorizontal: 16, marginBottom: 16, backgroundColor: 'rgba(13, 155, 106, 0.1)', borderWidth: 1.5, borderColor: 'rgba(13, 155, 106, 0.2)', padding: 16, borderRadius: 24 },
  resultTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#0D9B6A', marginBottom: 12 },
  compRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, justifyContent: 'space-between' },
  compItem: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 12, alignItems: 'center' },
  compLabel: { fontSize: 13, color: '#FFF', ...FONTS.bodyMedium, opacity: 1 },
  compValue: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginTop: 4 },
  compValueRed: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginTop: 4 },
  erosionBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 12, marginBottom: 12 },
  erosionIcon: { fontSize: 24, marginRight: 12 },
  erosionLabel: { fontSize: 14, color: '#FFF', ...FONTS.bodyMedium, opacity: 1 },
  erosionValue: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF' },
  costBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 16, borderRadius: 24, alignItems: 'center', marginBottom: 12 },
  costLabel: { fontSize: 14, color: '#FFF', ...FONTS.bodyMedium, textAlign: 'center', opacity: 1 },
  costValue: { fontSize: 28, ...FONTS.bodyBold, color: '#FFF', marginVertical: 4 },
  costSubLabel: { fontSize: 13, color: '#FFF', ...FONTS.bodyMedium, opacity: 1 },
  sipBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 12 },
  sipIcon: { fontSize: 24, marginRight: 12 },
  sipLabel: { fontSize: 14, color: '#FFF', ...FONTS.bodyMedium, opacity: 1 },
  sipValue: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF' },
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

