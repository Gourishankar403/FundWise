import React, { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, TextInput, Modal, KeyboardAvoidingView, Platform , Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import BottomNav from '../components/BottomNav';

const DEFAULT_INCOME = 1200000;
const DEFAULT_80C = 150000;
const DEFAULT_80D = 25000;
const DEFAULT_NPS = 50000;
const DEFAULT_HRA = 0;
const DEFAULT_HOME_LOAN = 100000;
const DEFAULT_OTHER_DEDUCTIONS = 0;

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
            <Text style={styles.modalHint}>Range: {prefix}{min.toLocaleString()}{suffix} - {prefix}{max.toLocaleString()}{suffix}</Text>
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

// Old Regime Tax Slabs FY 2025-26 (Unchanged)
const OLD_REGIME_SLABS = [
  { from: 0, to: 250000, rate: 0, label: '₹0 - ₹2.5L' },
  { from: 250000, to: 500000, rate: 5, label: '₹2.5L - ₹5L' },
  { from: 500000, to: 1000000, rate: 20, label: '₹5L - ₹10L' },
  { from: 1000000, to: Infinity, rate: 30, label: 'Above ₹10L' },
];

// New Regime Tax Slabs FY 2025-26 (Union Budget Feb 2025)
const NEW_REGIME_SLABS = [
  { from: 0, to: 400000, rate: 0, label: '₹0 - ₹4L' },
  { from: 400000, to: 800000, rate: 5, label: '₹4L - ₹8L' },
  { from: 800000, to: 1200000, rate: 10, label: '₹8L - ₹12L' },
  { from: 1200000, to: 1600000, rate: 15, label: '₹12L - ₹16L' },
  { from: 1600000, to: 2000000, rate: 20, label: '₹16L - ₹20L' },
  { from: 2000000, to: 2400000, rate: 25, label: '₹20L - ₹24L' },
  { from: 2400000, to: Infinity, rate: 30, label: 'Above ₹24L' },
];

const calculateOldRegime = (income: number, ded80c: number, ded80d: number, nps: number, hra: number, homeLoan: number, otherDed: number) =>{
  const standardDeduction = 50000;
  const capped80c = Math.min(ded80c, 150000);
  const cappedNps = Math.min(nps, 50000);
  const cappedHomeLoan = Math.min(homeLoan, 200000);
  const capped80d = Math.min(ded80d, 100000);

  const totalDeductions = standardDeduction + capped80c + capped80d + cappedNps + hra + cappedHomeLoan + otherDed;
  const taxableIncome = Math.max(0, income - totalDeductions);

  // Calculate slab-wise tax
  const slabBreakdown: { label: string; rate: number; taxableAmount: number; taxAmount: number }[] = [];
  let remainingIncome = taxableIncome;
  let totalTax = 0;

  for (const slab of OLD_REGIME_SLABS) {
    const slabWidth = slab.to === Infinity ? Infinity : slab.to - slab.from;
    const taxableInSlab = Math.min(Math.max(0, remainingIncome), slabWidth);
    const taxInSlab = taxableInSlab * (slab.rate / 100);
    slabBreakdown.push({ label: slab.label, rate: slab.rate, taxableAmount: taxableInSlab, taxAmount: Math.round(taxInSlab) });
    totalTax += taxInSlab;
    remainingIncome -= taxableInSlab;
    if (remainingIncome <= 0) break;
  }

  // Section 87A Rebate (Old Regime): If taxable income <= 5L, rebate up to ₹12,500
  let rebate87a = 0;
  if (taxableIncome <= 500000) {
    rebate87a = Math.min(totalTax, 12500);
    totalTax = totalTax - rebate87a;
  }

  const cess = totalTax * 0.04;
  const totalPayable = totalTax + cess;

  return {
    grossIncome: income, totalDeductions, taxableIncome,
    slabBreakdown, taxBeforeRebate: Math.round(totalTax + rebate87a),
    rebate87a: Math.round(rebate87a), taxAfterRebate: Math.round(totalTax),
    cess: Math.round(cess), totalPayable: Math.round(totalPayable),
    effectiveRate: income >0 ? ((totalPayable / income) * 100).toFixed(2) : '0',
    deductionBreakdown: [
      { label: 'Standard Deduction', value: standardDeduction },
      { label: 'Section 80C', value: capped80c },
      { label: 'Section 80D (Health)', value: capped80d },
      { label: 'NPS (80CCD(1B))', value: cappedNps },
      { label: 'HRA Exemption', value: hra },
      { label: 'Home Loan Interest (24b)', value: cappedHomeLoan },
      { label: 'Other Deductions', value: otherDed },
    ].filter(d =>d.value >0),
  };
};

const calculateNewRegime = (income: number) =>{
  const standardDeduction = 75000;
  const taxableIncome = Math.max(0, income - standardDeduction);

  const slabBreakdown: { label: string; rate: number; taxableAmount: number; taxAmount: number }[] = [];
  let remainingIncome = taxableIncome;
  let totalTax = 0;

  for (const slab of NEW_REGIME_SLABS) {
    const slabWidth = slab.to === Infinity ? Infinity : slab.to - slab.from;
    const taxableInSlab = Math.min(Math.max(0, remainingIncome), slabWidth);
    const taxInSlab = taxableInSlab * (slab.rate / 100);
    slabBreakdown.push({ label: slab.label, rate: slab.rate, taxableAmount: taxableInSlab, taxAmount: Math.round(taxInSlab) });
    totalTax += taxInSlab;
    remainingIncome -= taxableInSlab;
    if (remainingIncome <= 0) break;
  }

  // Section 87A Rebate in New Regime (Budget 2025): If taxable income <= 12L, rebate up to ₹60K
  let rebate87a = 0;
  if (taxableIncome <= 1200000) {
    rebate87a = Math.min(totalTax, 60000);
    totalTax = totalTax - rebate87a;
  }

  const cess = totalTax * 0.04;
  const totalPayable = totalTax + cess;

  return {
    grossIncome: income, totalDeductions: standardDeduction, taxableIncome,
    slabBreakdown, taxBeforeRebate: Math.round(totalTax + rebate87a),
    rebate87a: Math.round(rebate87a), taxAfterRebate: Math.round(totalTax),
    cess: Math.round(cess), totalPayable: Math.round(totalPayable),
    effectiveRate: income >0 ? ((totalPayable / income) * 100).toFixed(2) : '0',
  };
};

export default function TaxCalculatorScreen() {
  const navigation = useNavigation();
  const [income, setIncome] = useState(DEFAULT_INCOME);
  const [ded80c, setDed80c] = useState(DEFAULT_80C);
  const [ded80d, setDed80d] = useState(DEFAULT_80D);
  const [nps, setNps] = useState(DEFAULT_NPS);
  const [hra, setHra] = useState(DEFAULT_HRA);
  const [homeLoan, setHomeLoan] = useState(DEFAULT_HOME_LOAN);
  const [otherDed, setOtherDed] = useState(DEFAULT_OTHER_DEDUCTIONS);
  const [sliderKey, setSliderKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'comparison' | 'old' | 'new'>('comparison');
  const [showDeductions, setShowDeductions] = useState(true);

  const oldTax = useMemo(() =>calculateOldRegime(income, ded80c, ded80d, nps, hra, homeLoan, otherDed), [income, ded80c, ded80d, nps, hra, homeLoan, otherDed]);
  const newTax = useMemo(() =>calculateNewRegime(income), [income]);

  const savings = oldTax.totalPayable - newTax.totalPayable;
  const betterRegime = savings >0 ? 'New' : savings < 0 ? 'Old' : 'Same';

  const formatCurrency = (v: number) =>{
    if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)} Cr`;
    if (v >= 100000) return `₹${(v / 100000).toFixed(2)} L`;
    return `₹${v.toLocaleString()}`;
  };

  const handleReset = () =>{
    setIncome(DEFAULT_INCOME); setDed80c(DEFAULT_80C); setDed80d(DEFAULT_80D);
    setNps(DEFAULT_NPS); setHra(DEFAULT_HRA); setHomeLoan(DEFAULT_HOME_LOAN);
    setOtherDed(DEFAULT_OTHER_DEDUCTIONS); setSliderKey(k =>k + 1);
  };

  const renderSlabTable = (slabs: typeof OLD_REGIME_SLABS, breakdown: { label: string; rate: number; taxableAmount: number; taxAmount: number }[], isNew: boolean) =>(
    <View style={styles.slabTable}>
      <View style={styles.slabHeaderRow}>
        <Text style={[styles.slabHeaderCell, { flex: 2 }]}>Income Slab</Text>
        <Text style={styles.slabHeaderCell}>Rate</Text>
        <Text style={styles.slabHeaderCell}>Taxable</Text>
        <Text style={styles.slabHeaderCell}>Tax</Text>
      </View>
      {breakdown.map((slab, idx) =>(
        <View key={idx} style={[styles.slabRow, slab.taxableAmount >0 && styles.slabRowActive]}>
          <Text style={[styles.slabCell, { flex: 2 }, slab.taxableAmount >0 && styles.slabCellActive]}>{slab.label}</Text>
          <Text style={[styles.slabCell, slab.taxableAmount >0 && styles.slabCellActive]}>{slab.rate}%</Text>
          <Text style={[styles.slabCell, slab.taxableAmount >0 && styles.slabCellActive]}>{slab.taxableAmount >0 ? formatCurrency(slab.taxableAmount) : '-'}</Text>
          <Text style={[styles.slabCell, slab.taxableAmount >0 && styles.slabCellActive]}>{slab.taxAmount >0 ? formatCurrency(slab.taxAmount) : '-'}</Text>
        </View>
      ))}
    </View>
  );

  const renderTaxDetail = (data: ReturnType<typeof calculateOldRegime>| ReturnType<typeof calculateNewRegime>, isOld: boolean) =>(
    <View style={styles.detailSection}>
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Gross Income</Text>
        <Text style={styles.detailValue}>{formatCurrency(data.grossIncome)}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.detailLabelGreen}>(-) Total Deductions</Text>
        <Text style={styles.detailValueGreen}>- {formatCurrency(data.totalDeductions)}</Text>
      </View>
      {isOld && 'deductionBreakdown' in data && (data as ReturnType<typeof calculateOldRegime>).deductionBreakdown.map((d, i) =>(
        <View key={i} style={styles.subDetailRow}>
          <Text style={styles.subDetailLabel}>{d.label}</Text>
          <Text style={styles.subDetailValue}>{formatCurrency(d.value)}</Text>
        </View>
      ))}
      {!isOld && (
        <View style={styles.subDetailRow}>
          <Text style={styles.subDetailLabel}>Standard Deduction</Text>
          <Text style={styles.subDetailValue}>{formatCurrency(75000)}</Text>
        </View>
      )}
      <View style={[styles.detailRow, styles.detailRowHighlight]}>
        <Text style={styles.detailLabelBold}>Taxable Income</Text>
        <Text style={styles.detailValueBold}>{formatCurrency(data.taxableIncome)}</Text>
      </View>
      <View style={styles.divider} />
      <Text style={styles.sectionSubTitle}>Slab-wise Calculation</Text>
      {renderSlabTable(isOld ? OLD_REGIME_SLABS : NEW_REGIME_SLABS, data.slabBreakdown, !isOld)}
      <View style={styles.divider} />
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Tax Before Rebate</Text>
        <Text style={styles.detailValue}>{formatCurrency(data.taxBeforeRebate)}</Text>
      </View>
      {data.rebate87a >0 && (
        <View style={styles.detailRow}>
          <Text style={styles.detailLabelGreen}>(-) Sec 87A Rebate</Text>
          <Text style={styles.detailValueGreen}>- {formatCurrency(data.rebate87a)}</Text>
        </View>
      )}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Tax After Rebate</Text>
        <Text style={styles.detailValue}>{formatCurrency(data.taxAfterRebate)}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>(+) Health & Education Cess (4%)</Text>
        <Text style={styles.detailValue}>{formatCurrency(data.cess)}</Text>
      </View>
      <View style={[styles.detailRow, styles.totalRow]}>
        <Text style={styles.totalLabel}>Total Tax Payable</Text>
        <Text style={styles.totalValue}>{formatCurrency(data.totalPayable)}</Text>
      </View>
      <View style={styles.effectiveRateBox}>
        <Text style={styles.effectiveRateLabel}>Effective Tax Rate</Text>
        <Text style={styles.effectiveRateValue}>{data.effectiveRate}%</Text>
      </View>
      {isOld ? (
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Old Regime Benefits</Text>
          <Text style={styles.infoText}>80C: ELSS, PPF, EPF, LIC, etc. (up to ₹1.5L)</Text>
          <Text style={styles.infoText}>80D: Health insurance premiums (up to ₹1L)</Text>
          <Text style={styles.infoText}>80CCD(1B): NPS contribution (up to ₹50K extra)</Text>
          <Text style={styles.infoText}>24(b): Home loan interest (up to ₹2L)</Text>
          <Text style={styles.infoText}>HRA: House rent allowance exemption</Text>
          <Text style={styles.infoText}>Rebate u/s 87A up to ₹12,500 if taxable income ₹5L</Text>
        </View>
      ) : (
        <View style={[styles.infoBox, styles.infoBoxNew]}>
          <Text style={styles.infoTitle}>New Regime (Default FY 2025-26 — Budget 2025)</Text>
          <Text style={styles.infoText}>Standard Deduction: ₹75,000 for salaried individuals</Text>
          <Text style={styles.infoText}>No 80C, 80D, HRA, or home loan deductions</Text>
          <Text style={styles.infoText}>7 tax slabs with lower rates (nil up to ₹4L)</Text>
          <Text style={styles.infoText}>Rebate u/s 87A up to ₹60,000 (income up to ₹12L = zero tax)</Text>
          <Text style={styles.infoText}>Salaried income up to ₹12.75L is effectively tax-free</Text>
          <Text style={styles.infoText}>New 25% slab for ₹20L - ₹24L range</Text>
          <Text style={styles.infoText}>NPS employer contribution (80CCD(2)) still allowed</Text>
          <Text style={styles.infoText}>Best for those with fewer deductions</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Tax Calculator</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Income Input */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Annual Gross Income (FY 2025-26)</Text>
          <EditableValue value={income} onValueChange={setIncome} label="Annual Income" prefix="₹" min={250000} max={50000000} step={50000} />
          <Slider key={`i-${sliderKey}`} style={styles.slider} minimumValue={250000} maximumValue={50000000} step={50000} value={income} onValueChange={setIncome} minimumTrackTintColor="#3B82F6" thumbTintColor="#FFF" />
          <View style={styles.sliderLabels}><Text style={styles.sliderLabel}>₹2.5L</Text><Text style={styles.sliderLabel}>₹5 Cr</Text></View>
        </View>

        {/* Deductions - Old Regime */}
        <TouchableOpacity style={styles.card} onPress={() =>setShowDeductions(!showDeductions)} activeOpacity={0.8}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Deductions (for Old Regime)</Text>
            <Text style={styles.expandIcon}>{showDeductions ? '' : ''}</Text>
          </View>
          {!showDeductions && (
            <Text style={styles.collapsedText}>Total: {formatCurrency(oldTax.totalDeductions)} Tap to expand</Text>
          )}
        </TouchableOpacity>

        {showDeductions && (
          <View style={styles.deductionsContainer}>
            <View style={styles.dedCard}>
              <Text style={styles.dedCardTitle}>Section 80C (Max ₹1.5L)</Text>
              <Text style={styles.dedCardDesc}>ELSS, PPF, EPF, LIC, NSC, Tax-saving FD, etc.</Text>
              <EditableValue value={ded80c} onValueChange={setDed80c} label="80C Deduction" prefix="₹" min={0} max={150000} step={5000} />
            </View>
            <View style={styles.dedCard}>
              <Text style={styles.dedCardTitle}>Section 80D - Health Insurance (Max ₹1L)</Text>
              <Text style={styles.dedCardDesc}>Self: ₹25K | Parents (senior): ₹50K | Total up to ₹1L</Text>
              <EditableValue value={ded80d} onValueChange={setDed80d} label="80D Deduction" prefix="₹" min={0} max={100000} step={5000} />
            </View>
            <View style={styles.dedRow}>
              <View style={styles.dedHalfCard}>
                <Text style={styles.dedSmallTitle}>NPS 80CCD(1B)</Text>
                <Text style={styles.dedSmallDesc}>Max ₹50K extra</Text>
                <EditableValue value={nps} onValueChange={setNps} label="NPS" prefix="₹" min={0} max={50000} step={5000} />
              </View>
              <View style={styles.dedHalfCard}>
                <Text style={styles.dedSmallTitle}>HRA Exemption</Text>
                <Text style={styles.dedSmallDesc}>As per rules</Text>
                <EditableValue value={hra} onValueChange={setHra} label="HRA" prefix="₹" min={0} max={500000} step={5000} />
              </View>
            </View>
            <View style={styles.dedRow}>
              <View style={styles.dedHalfCard}>
                <Text style={styles.dedSmallTitle}>Home Loan 24(b)</Text>
                <Text style={styles.dedSmallDesc}>Max ₹2L interest</Text>
                <EditableValue value={homeLoan} onValueChange={setHomeLoan} label="Home Loan" prefix="₹" min={0} max={200000} step={10000} />
              </View>
              <View style={styles.dedHalfCard}>
                <Text style={styles.dedSmallTitle}>Other (80E, 80G...)</Text>
                <Text style={styles.dedSmallDesc}>Education, donations</Text>
                <EditableValue value={otherDed} onValueChange={setOtherDed} label="Other Deductions" prefix="₹" min={0} max={500000} step={5000} />
              </View>
            </View>
          </View>
        )}

        {/* Quick Comparison Banner */}
        <View style={[styles.card, styles.comparisonBanner]}>
          <Text style={styles.compBannerTitle}><Ionicons name="flash-outline" size={18} color="#FFF" />Quick Comparison</Text>
          <View style={styles.compBannerRow}>
            <View style={[styles.compBannerItem, betterRegime === 'Old' && styles.winnerItem]}>
              <Text style={styles.compBannerLabel}>Old Regime</Text>
              <Text style={[styles.compBannerValue, betterRegime === 'Old' && styles.winnerValue]}>{formatCurrency(oldTax.totalPayable)}</Text>
              <Text style={styles.compBannerRate}>Effective: {oldTax.effectiveRate}%</Text>
              {betterRegime === 'Old' && <View style={styles.winnerBadge}><Text style={styles.winnerBadgeText}>Better</Text></View>}
            </View>
            <View style={styles.vsBox}><Text style={styles.vsText}>VS</Text></View>
            <View style={[styles.compBannerItem, betterRegime === 'New' && styles.winnerItem]}>
              <Text style={styles.compBannerLabel}>New Regime</Text>
              <Text style={[styles.compBannerValue, betterRegime === 'New' && styles.winnerValue]}>{formatCurrency(newTax.totalPayable)}</Text>
              <Text style={styles.compBannerRate}>Effective: {newTax.effectiveRate}%</Text>
              {betterRegime === 'New' && <View style={styles.winnerBadge}><Text style={styles.winnerBadgeText}>Better</Text></View>}
            </View>
          </View>
          <View style={styles.savingsStrip}>
            <Text style={styles.savingsStripText}>
              {betterRegime === 'Same' ? 'Both regimes result in the same tax!' : `You save ${formatCurrency(Math.abs(savings))} with the ${betterRegime} Regime`}
            </Text>
          </View>
          <View style={styles.monthlyImpact}>
            <Text style={styles.monthlyLabel}>Monthly Take-Home Impact</Text>
            <View style={styles.monthlyRow}>
              <View style={styles.monthlyItem}>
                <Text style={styles.monthlyItemLabel}>Old</Text>
                <Text style={styles.monthlyItemValue}>{formatCurrency(Math.round((income - oldTax.totalPayable) / 12))}/mo</Text>
              </View>
              <View style={styles.monthlyItem}>
                <Text style={styles.monthlyItemLabel}>New</Text>
                <Text style={styles.monthlyItemValue}>{formatCurrency(Math.round((income - newTax.totalPayable) / 12))}/mo</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tab Selector for Detailed View */}
        <View style={styles.tabContainer}>
          <TouchableOpacity style={[styles.tab, activeTab === 'comparison' && styles.tabActive]} onPress={() =>setActiveTab('comparison')}>
            <Text style={[styles.tabText, activeTab === 'comparison' && styles.tabTextActive]}>Summary</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'old' && styles.tabActive]} onPress={() =>setActiveTab('old')}>
            <Text style={[styles.tabText, activeTab === 'old' && styles.tabTextActive]}>Old Regime</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'new' && styles.tabActive]} onPress={() =>setActiveTab('new')}>
            <Text style={[styles.tabText, activeTab === 'new' && styles.tabTextActive]}>New Regime</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'comparison' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}><Ionicons name="bar-chart-outline" size={18} color="#FFF" />Side-by-Side Breakdown</Text>
            <View style={styles.sideBySideHeader}>
              <Text style={[styles.sbsHeaderText, { flex: 2 }]}>Particulars</Text>
              <Text style={styles.sbsHeaderText}>Old</Text>
              <Text style={styles.sbsHeaderText}>New</Text>
            </View>
            {[
              { label: 'Gross Income', old: income, new: income },
              { label: 'Total Deductions', old: oldTax.totalDeductions, new: newTax.totalDeductions, isDeduction: true },
              { label: 'Taxable Income', old: oldTax.taxableIncome, new: newTax.taxableIncome, bold: true },
              { label: 'Tax (before rebate)', old: oldTax.taxBeforeRebate, new: newTax.taxBeforeRebate },
              { label: 'Sec 87A Rebate', old: oldTax.rebate87a, new: newTax.rebate87a, isDeduction: true },
              { label: 'Tax (after rebate)', old: oldTax.taxAfterRebate, new: newTax.taxAfterRebate },
              { label: 'Cess (4%)', old: oldTax.cess, new: newTax.cess },
              { label: 'Total Tax', old: oldTax.totalPayable, new: newTax.totalPayable, bold: true, highlight: true },
            ].map((row, idx) =>(
              <View key={idx} style={[styles.sbsRow, row.highlight && styles.sbsRowHighlight, row.bold && styles.sbsRowBold]}>
                <Text style={[styles.sbsLabel, { flex: 2 }, row.bold && styles.sbsBold]}>{row.label}</Text>
                <Text style={[styles.sbsValue, row.isDeduction && row.old >0 && styles.sbsGreen, row.bold && styles.sbsBold]}>
                  {row.isDeduction && row.old >0 ? `-${formatCurrency(row.old)}` : formatCurrency(row.old)}
                </Text>
                <Text style={[styles.sbsValue, row.isDeduction && (row.new as number) >0 && styles.sbsGreen, row.bold && styles.sbsBold]}>
                  {row.isDeduction && (row.new as number) >0 ? `-${formatCurrency(row.new as number)}` : formatCurrency(row.new as number)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'old' && (
          <View style={[styles.card, styles.oldRegimeCard]}>
            <Text style={styles.cardTitle}>Old Regime - Detailed Calculation</Text>
            {renderTaxDetail(oldTax, true)}
          </View>
        )}

        {activeTab === 'new' && (
          <View style={[styles.card, styles.newRegimeCard]}>
            <Text style={styles.cardTitle}>New Regime - Detailed Calculation</Text>
            {renderTaxDetail(newTax, false)}
          </View>
        )}

        {/* Tax Saving Tips */}
        <View style={[styles.card, styles.tipsCard]}>
          <Text style={styles.cardTitle}><Ionicons name="bulb-outline" size={18} color="#FFF" />Tax Saving Tips</Text>
          {betterRegime === 'Old' ? (
            <>
              <Text style={styles.tipText}><Ionicons name="checkmark-circle-outline" size={18} color="#FFF" />Old Regime is better for you with deductions of {formatCurrency(oldTax.totalDeductions)}</Text>
              {ded80c < 150000 && <Text style={styles.tipText}><Ionicons name="cash-outline" size={18} color="#FFF" />You can save more! Maximize 80C to ₹1.5L (₹{(150000 - ded80c).toLocaleString()} remaining)</Text>}
              {nps < 50000 && <Text style={styles.tipText}>Consider NPS contribution up to ₹50K for extra ₹{(50000 - nps).toLocaleString()} deduction</Text>}
              {ded80d < 25000 && <Text style={styles.tipText}>Get health insurance for 80D benefits (up to ₹25K for self)</Text>}
            </>
          ) : betterRegime === 'New' ? (
            <>
              <Text style={styles.tipText}><Ionicons name="checkmark-circle-outline" size={18} color="#FFF" />New Regime is better — your deductions ({formatCurrency(oldTax.totalDeductions)}) don't offset the lower slab rates</Text>
              <Text style={styles.tipText}><Ionicons name="bulb-outline" size={18} color="#FFF" />You'd need deductions of at least {formatCurrency(Math.round(savings / 0.3 + oldTax.totalDeductions))} to make Old Regime better</Text>
              <Text style={styles.tipText}>New Regime is the default — no need to opt out</Text>
            </>
          ) : (
            <Text style={styles.tipText}>Both regimes result in the same tax. Consider future plans carefully!</Text>
          )}
        </View>

        <View style={styles.btns}>
          <TouchableOpacity style={styles.secBtn} onPress={handleReset}><Text style={styles.secBtnText}>Reset All</Text></TouchableOpacity>
          <TouchableOpacity style={styles.priBtn} onPress={() =>navigation.navigate('CalculatorHub' as never)}><Text style={styles.priBtnText}>More Calculators</Text></TouchableOpacity>
        </View>

        <View style={styles.disclaimer}><Text style={styles.disclaimerText}><Ionicons name="book-outline" size={18} color="#FFF" />Calculations based on FY 2025-26 (AY 2026-27) Union Budget 2025 rates. Surcharge not included. Consult a CA for exact figures.</Text></View>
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

  // Cards
  inputsWrapper: { backgroundColor: 'transparent', borderRadius: 24, padding: 16, marginBottom: 24,  },
  card: { marginHorizontal: 20, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 20, padding: 24, marginBottom: 20,  shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 16, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 16 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  expandIcon: { fontSize: 14, color: '#FFF' },
  collapsedText: { fontSize: 13, color: '#FFF', ...FONTS.bodyMedium, marginTop: 4 },

  // Editable
  editable: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', padding: 4, marginTop: 8, marginBottom: 8 },
  editText: { fontSize: 24, ...FONTS.bodyBold, color: '#FFF' },
  slider: { width: '100%', height: 40 },
  sliderLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -6 },
  sliderLabel: { fontSize: 16, ...FONTS.bodyBold, color: '#FFFFFF', opacity: 1 },

  // Deductions
  deductionsContainer: { marginHorizontal: 20, marginTop: 16, marginBottom: 16 },
  dedCard: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 24, borderRadius: 24, marginBottom: 16, elevation: 1 },
  dedCardTitle: { fontSize: 16, ...FONTS.bodyBold, color: '#FFF', marginBottom: 4 },
  dedCardDesc: { fontSize: 13, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 12 },
  dedRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  dedHalfCard: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 24, borderRadius: 24, elevation: 1 },
  dedSmallTitle: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF', marginBottom: 4 },
  dedSmallDesc: { fontSize: 12, ...FONTS.bodyMedium, color: '#FFF', marginBottom: 12 },

  // Comparison Banner
  comparisonBanner: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  compBannerTitle: { fontSize: 16, fontWeight: '800', color: '#FFF', marginBottom: 12, textAlign: 'center' },
  compBannerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  compBannerItem: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', padding: 14, borderRadius: 16, alignItems: 'center' },
  winnerItem: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  compBannerLabel: { fontSize: 12, color: '#FFF', ...FONTS.bodyMedium, marginBottom: 4 },
  compBannerValue: { fontSize: 20, fontWeight: '800', color: '#FFF' },
  winnerValue: { color: '#FFF' },
  compBannerRate: { fontSize: 11, color: '#FFF', marginTop: 2 },
  winnerBadge: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, marginTop: 6 },
  winnerBadgeText: { fontSize: 11, color: '#FFF', ...FONTS.bodyBold },
  vsBox: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', justifyContent: 'center', alignItems: 'center', marginHorizontal: 6 },
  vsText: { fontSize: 12, fontWeight: '800', color: '#FFF' },
  savingsStrip: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 10, borderRadius: 10, alignItems: 'center', marginBottom: 8 },
  savingsStripText: { fontSize: 13, color: '#FFF', ...FONTS.bodyBold },
  monthlyImpact: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 12, borderRadius: 10 },
  monthlyLabel: { fontSize: 12, color: '#FFF', textAlign: 'center', marginBottom: 8, ...FONTS.bodyMedium },
  monthlyRow: { flexDirection: 'row', gap: 12 },
  monthlyItem: { flex: 1, alignItems: 'center' },
  monthlyItemLabel: { fontSize: 11, color: '#FFF' },
  monthlyItemValue: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF' },

  // Tabs
  tabContainer: { flexDirection: 'row', marginHorizontal: 20, marginTop: 12, marginBottom: 24, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 16, padding: 6 },
  tab: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  tabActive: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  tabText: { fontSize: 14, ...FONTS.bodyMedium, color: '#FFF' },
  tabTextActive: { color: '#FFF' },

  // Side by side
  sideBySideHeader: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1.5, borderBottomColor: 'rgba(255, 255, 255, 0.3)', marginBottom: 8 },
  sbsHeaderText: { flex: 1, fontSize: 13, ...FONTS.bodyBold, color: '#FFF', textAlign: 'center' },
  sbsRow: { flexDirection: 'row', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255, 255, 255, 0.15)', alignItems: 'center' },
  sbsRowHighlight: { backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: 24, marginVertical: 8, paddingHorizontal: 16, paddingVertical: 16 },
  sbsRowBold: {},
  sbsLabel: { flex: 1, fontSize: 13, color: '#FFF' },
  sbsValue: { flex: 1, fontSize: 13, color: '#FFF', textAlign: 'center' },
  sbsBold: { ...FONTS.bodyBold },
  sbsGreen: { color: '#FFF' },

  // Detailed view
  oldRegimeCard: { borderLeftWidth: 4, borderLeftColor: '#FF9800' },
  newRegimeCard: { borderLeftWidth: 4, borderLeftColor: '#3F51B5' },
  detailSection: {},
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, alignItems: 'center' },
  detailRowHighlight: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, padding: 14, marginVertical: 6 },
  detailLabel: { fontSize: 13, color: '#FFF' },
  detailValue: { fontSize: 13, ...FONTS.bodyMedium, color: '#FFF' },
  detailLabelGreen: { fontSize: 13, color: '#FFF' },
  detailValueGreen: { fontSize: 13, ...FONTS.bodyMedium, color: '#FFF' },
  detailLabelBold: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF' },
  detailValueBold: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF' },
  subDetailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingLeft: 16, paddingVertical: 6 },
  subDetailLabel: { fontSize: 12, color: '#FFF' },
  subDetailValue: { fontSize: 12, color: '#FFF' },
  divider: { height: 1, backgroundColor: 'rgba(255, 255, 255, 0.2)', marginVertical: 16 },
  sectionSubTitle: { fontSize: 14, ...FONTS.bodyBold, color: '#FFF', marginBottom: 12 },
  totalRow: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 18, borderRadius: 16, marginTop: 12 },
  totalLabel: { fontSize: 14, color: '#FFF', ...FONTS.bodyMedium },
  totalValue: { fontSize: 20, fontWeight: '800', color: '#FFF' },
  effectiveRateBox: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 14, backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, marginTop: 10 },
  effectiveRateLabel: { fontSize: 13, color: '#FFF' },
  effectiveRateValue: { fontSize: 16, fontWeight: '800', color: '#FFF' },

  // Slab table
  slabTable: { marginBottom: 8 },
  slabHeaderRow: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1.5, borderBottomColor: '#E0E0E0' },
  slabHeaderCell: { flex: 1, fontSize: 10, ...FONTS.bodyBold, color: '#FFF', textAlign: 'center' },
  slabRow: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1.5, borderBottomColor: 'rgba(255, 255, 255, 0.4)' },
  slabRowActive: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 6, marginVertical: 1 },
  slabCell: { flex: 1, fontSize: 11, color: '#FFF', textAlign: 'center' },
  slabCellActive: { color: '#FFF', ...FONTS.bodyMedium },

  // Info box
  infoBox: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', padding: 14, borderRadius: 12, marginTop: 12, borderLeftWidth: 3, borderLeftColor: '#FF9800' },
  infoBoxNew: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderLeftColor: '#3F51B5' },
  infoTitle: { fontSize: 13, ...FONTS.bodyBold, color: '#FFF', marginBottom: 8 },
  infoText: { fontSize: 12, color: '#FFF', marginBottom: 3, lineHeight: 18 },

  // Tips
  tipsCard: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  tipText: { fontSize: 13, color: '#FFF', marginBottom: 6, lineHeight: 20 },

  // Buttons
  btns: { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginTop: 16 },
  secBtn: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  secBtnText: { fontSize: 15, color: '#FFF', ...FONTS.bodyMedium },
  priBtn: { flex: 1, backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  priBtnText: { fontSize: 15, color: '#FFF', ...FONTS.bodyBold },

  disclaimer: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', marginHorizontal: 20, marginTop: 16, padding: 16, borderRadius: 16 },
  disclaimerText: { fontSize: 12, color: '#FFF', lineHeight: 18, ...FONTS.bodyMedium },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0', borderRadius: 24, padding: 24, width: '85%', alignItems: 'center' },
  modalTitle: { fontSize: 18, ...FONTS.bodyBold, color: '#FFF', marginBottom: 20 },
  modalInputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, paddingHorizontal: 16, width: '100%' },
  modalPrefix: { fontSize: 20, ...FONTS.bodyMedium, color: '#FFF' },
  modalInput: { flex: 1, fontSize: 24, ...FONTS.bodyBold, color: '#FFF', paddingVertical: 16, textAlign: 'center' },
  modalSuffix: { fontSize: 16, color: '#FFF' },
  modalHint: { fontSize: 12, color: '#FFF', marginTop: 8 },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
  cancelBtn: { flex: 1, paddingVertical: 14, alignItems: 'center', backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16 },
  cancelText: { fontSize: 16, color: '#FFF', ...FONTS.bodyMedium },
  saveBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#C0C0C0' },
  saveText: { fontSize: 16, color: '#FFF', ...FONTS.bodyBold },
});


