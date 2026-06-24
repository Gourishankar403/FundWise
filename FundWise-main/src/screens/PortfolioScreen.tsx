import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet, ActivityIndicator } from 'react-native';
import BottomNav from '../components/BottomNav';
import { usePortfolio } from '../hooks/usePortfolio';
import { usePortfolioSummary } from '../hooks/usePortfolio';
import { useUserStore } from '../store/userStore';

export default function PortfolioScreen() {
  const { user } = useUserStore();
  const { portfolio, isLoading } = usePortfolio();
  const { summary } = usePortfolioSummary();

  const totalValue = summary?.currentValue || 0;
  const totalInvested = summary?.totalInvestment || 0;
  const profitLoss = summary?.totalProfitLoss || 0;
  const profitLossPct = summary?.totalProfitLossPercentage || 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>💼</Text>
        <Text style={styles.headerTitle}>My Portfolio</Text>
        <Text style={styles.headerSubtitle}>
          {user?.name ? `${user.name}'s holdings` : 'Track your investments'}
        </Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.mapContainer}>
          <View style={styles.mapBox}>
            <Text style={styles.mapIcon}>📊</Text>
            <Text style={styles.foxIcon}>🦊</Text>
          </View>
        </View>
        
        <View style={styles.portfolioCard}>
          <Text style={styles.label}>Portfolio Value:</Text>
          {isLoading ? (
            <ActivityIndicator size="small" color="#C8ECD0" style={{ marginVertical: 20 }} />
          ) : (
            <>
              <View style={styles.balanceRow}>
                <Text style={styles.balanceAmount}>
                  ₹{totalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </Text>
                <Text style={[styles.percentageAmount, { color: profitLoss >= 0 ? '#10B981' : '#EF4444' }]}>
                  {profitLoss >= 0 ? '+' : ''}{profitLossPct.toFixed(1)}%
                </Text>
              </View>
              <Text style={styles.balanceLabel}>
                Invested: ₹{totalInvested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                {profitLoss !== 0 && ` • P&L: ₹${profitLoss.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
              </Text>
              
              {portfolio && portfolio.length > 0 ? (
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Your Holdings:</Text>
                  {portfolio.map((item: any) => {
                    const currentPrice = item.current_price || item.purchase_price;
                    const value = item.quantity * currentPrice;
                    const cost = item.quantity * item.purchase_price;
                    const pnl = ((currentPrice - item.purchase_price) / item.purchase_price) * 100;
                    return (
                      <View key={item.id} style={styles.holdingRow}>
                        <View>
                          <Text style={styles.holdingSymbol}>{item.stock_symbol}</Text>
                          <Text style={styles.holdingName}>{item.stock_name}</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                          <Text style={styles.holdingValue}>₹{value.toLocaleString('en-IN')}</Text>
                          <Text style={[styles.holdingPnl, { color: pnl >= 0 ? '#10B981' : '#EF4444' }]}>
                            {pnl >= 0 ? '+' : ''}{pnl.toFixed(1)}%
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text style={{ color: '#7D7D7D', textAlign: 'center', padding: 20 }}>
                  No holdings yet. Add stocks to track your portfolio!
                </Text>
              )}
            </>
          )}
          
          <View style={styles.mascotContainer}>
            <Text style={styles.mascotIcon}>🦊</Text>
          </View>
          
          <Text style={styles.disclaimer}>For educational purposes only. Not financial advice.</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.warningButton}
          onPress={() => {}}
        >
          <Text style={styles.warningButtonText}>
            Track virtual investments to learn about the stock market
          </Text>
        </TouchableOpacity>
      </ScrollView>
      
      <BottomNav active="Portfolio" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8ECD0',
  },
  header: {
    paddingTop: 64,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    padding: 20,
  },
  mapBox: {
    height: 208,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapIcon: {
    fontSize: 96,
  },
  foxIcon: {
    fontSize: 72,
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  portfolioCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  percentageAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  balanceLabel: {
    fontSize: 12,
    color: '#7D7D7D',
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#C8ECD0',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  progressValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  returnValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  mascotContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  mascotIcon: {
    fontSize: 72,
  },
  disclaimer: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  warningButton: {
    backgroundColor: '#FBBF24',
    marginHorizontal: 20,
    marginBottom: 32,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
  },
  warningButtonText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '600',
    textAlign: 'center',
  },
  holdingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  holdingSymbol: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  holdingName: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  holdingValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  holdingPnl: {
    fontSize: 12,
    fontWeight: '600',
  },
});
