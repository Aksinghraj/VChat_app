import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {
  Wallet as WalletIcon,
  Send,
  Download,
  CreditCard,
  Smartphone,
  Zap,
  ArrowUpRight,
  ArrowDownLeft,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockTransactions } from '@/mocks/data';
import { Transaction, WalletBalance } from '@/types';

export default function PaymentsScreen() {
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [balance] = useState<WalletBalance>({
    main: 12450.75,
    rewards: 350,
    currency: '₹',
  });
  const [upiId, setUpiId] = useState<string>('');

  const formatCurrency = (amount: number): string => {
    return `${balance.currency}${amount.toFixed(2)}`;
  };

  const quickActions = [
    { id: 'send', icon: Send, label: 'Send Money', color: Colors.light.primary },
    { id: 'request', icon: Download, label: 'Request', color: '#6366F1' },
    { id: 'scan', icon: CreditCard, label: 'Scan QR', color: '#EC4899' },
    { id: 'cards', icon: CreditCard, label: 'Cards', color: '#F59E0B' },
  ];

  const billPayments = [
    { id: 'mobile', icon: Smartphone, label: 'Mobile', color: '#8B5CF6' },
    { id: 'electricity', icon: Zap, label: 'Electricity', color: '#F59E0B' },
    { id: 'more', icon: CreditCard, label: 'More', color: Colors.light.primary },
  ];

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'sent':
        return <ArrowUpRight size={20} color={Colors.light.danger} />;
      case 'received':
        return <ArrowDownLeft size={20} color={Colors.light.success} />;
      case 'payment':
        return <CreditCard size={20} color={Colors.light.accent} />;
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'BharatPay',
          headerStyle: {
            backgroundColor: Colors.light.card,
          },
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <WalletIcon size={28} color="#FFFFFF" />
            <Text style={styles.balanceLabel}>Total Balance</Text>
          </View>
          <Text style={styles.balanceAmount}>
            {formatCurrency(balance.main)}
          </Text>
          <View style={styles.rewardsContainer}>
            <Text style={styles.rewardsText}>
              Rewards: {formatCurrency(balance.rewards)}
            </Text>
          </View>
        </View>

        <View style={styles.upiSection}>
          <Text style={styles.sectionTitle}>Quick Pay</Text>
          <View style={styles.upiInputContainer}>
            <TextInput
              style={styles.upiInput}
              placeholder="Enter UPI ID or Phone Number"
              placeholderTextColor={Colors.light.secondaryText}
              value={upiId}
              onChangeText={setUpiId}
            />
            <TouchableOpacity style={styles.payButton}>
              <Text style={styles.payButtonText}>Pay</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.actionsSection}>
          <View style={styles.actionsGrid}>
            {quickActions.map(action => (
              <TouchableOpacity key={action.id} style={styles.actionCard}>
                <View
                  style={[
                    styles.actionIcon,
                    { backgroundColor: action.color + '15' },
                  ]}
                >
                  <action.icon size={24} color={action.color} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.billsSection}>
          <Text style={styles.sectionTitle}>Bill Payments</Text>
          <View style={styles.billsGrid}>
            {billPayments.map(bill => (
              <TouchableOpacity key={bill.id} style={styles.billCard}>
                <View
                  style={[
                    styles.billIcon,
                    { backgroundColor: bill.color + '15' },
                  ]}
                >
                  <bill.icon size={28} color={bill.color} />
                </View>
                <Text style={styles.billLabel}>{bill.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {transactions.map(transaction => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionIcon}>
                {getTransactionIcon(transaction.type)}
              </View>
              <View style={styles.transactionContent}>
                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>
                {transaction.recipient && (
                  <Text style={styles.transactionRecipient}>
                    {transaction.recipient}
                  </Text>
                )}
              </View>
              <View style={styles.transactionRight}>
                <Text
                  style={[
                    styles.transactionAmount,
                    transaction.type === 'received'
                      ? styles.amountPositive
                      : styles.amountNegative,
                  ]}
                >
                  {transaction.type === 'received' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  balanceCard: {
    backgroundColor: Colors.light.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 20,
  },
  balanceHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
    marginBottom: 12,
  },
  balanceLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500' as const,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  rewardsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-start' as const,
  },
  rewardsText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '600' as const,
  },
  upiSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 16,
  },
  upiInputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
  },
  upiInput: {
    flex: 1,
    backgroundColor: Colors.light.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 15,
    color: Colors.light.text,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  payButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700' as const,
  },
  actionsSection: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  actionsGrid: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
  },
  actionCard: {
    alignItems: 'center' as const,
    flex: 1,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: '600' as const,
    textAlign: 'center' as const,
  },
  billsSection: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  billsGrid: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  billCard: {
    flex: 1,
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center' as const,
  },
  billIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginBottom: 8,
  },
  billLabel: {
    fontSize: 13,
    color: Colors.light.text,
    fontWeight: '600' as const,
  },
  transactionsSection: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  transactionItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.light.card,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.background,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginRight: 12,
  },
  transactionContent: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 2,
  },
  transactionRecipient: {
    fontSize: 13,
    color: Colors.light.secondaryText,
  },
  transactionRight: {
    alignItems: 'flex-end' as const,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  amountPositive: {
    color: Colors.light.success,
  },
  amountNegative: {
    color: Colors.light.text,
  },
});
