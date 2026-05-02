import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useFinance } from '../context/FinanceContext';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const {
    income,
    getTotalMonthlyFixedCosts,
    getAvailableMoney,
    getMonthlyExpenses,
    getYearlyExpenses,
    getFixedCostsAccountBalance,
  } = useFinance();

  const monthlyExpenses = getMonthlyExpenses();
  const yearlyExpenses = getYearlyExpenses();
  const totalFixed = getTotalMonthlyFixedCosts();
  const available = getAvailableMoney();
  const accountBalance = getFixedCostsAccountBalance();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Finance Overview</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Monthly Net Income</Text>
        <Text style={styles.incomeValue}>€{income.toFixed(2)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Fixed Costs Account</Text>
        <Text style={[styles.accountValue, accountBalance >= 0 ? styles.positive : styles.negative]}>
          €{accountBalance.toFixed(2)}
        </Text>
        <Text style={styles.accountSubtext}>
          Monthly allocation: €{totalFixed.toFixed(2)}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Available Money</Text>
        <Text style={[styles.availableValue, available >= 0 ? styles.positive : styles.negative]}>
          €{available.toFixed(2)}
        </Text>
        <Text style={styles.subtext}>After fixed costs</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Monthly Expenses</Text>
        {monthlyExpenses.length === 0 ? (
          <Text style={styles.emptyText}>No monthly expenses added</Text>
        ) : (
          monthlyExpenses.map((expense) => (
            <View key={expense.id} style={styles.expenseRow}>
              <Text style={styles.expenseName}>{expense.name}</Text>
              <Text style={styles.expenseAmount}>€{expense.amount.toFixed(2)}</Text>
            </View>
          ))
        )}
        {monthlyExpenses.length > 0 && (
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Total Monthly</Text>
            <Text style={styles.totalAmount}>
              €{monthlyExpenses.reduce((s, e) => s + e.amount, 0).toFixed(2)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Yearly Expenses (Monthly Breakdown)</Text>
        {yearlyExpenses.length === 0 ? (
          <Text style={styles.emptyText}>No yearly expenses added</Text>
        ) : (
          yearlyExpenses.map((expense) => (
            <View key={expense.id} style={styles.expenseRow}>
              <Text style={styles.expenseName}>{expense.name}</Text>
              <View style={styles.yearlyDetails}>
                <Text style={styles.expenseAmount}>€{expense.amount.toFixed(2)}/yr</Text>
                <Text style={styles.monthlyBreakdown}>€{(expense.amount / 12).toFixed(2)}/mo</Text>
              </View>
            </View>
          ))
        )}
        {yearlyExpenses.length > 0 && (
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Yearly Monthly Breakdown</Text>
            <Text style={styles.totalAmount}>
              €{yearlyExpenses.reduce((s, e) => s + e.amount / 12, 0).toFixed(2)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Income</Text>
          <Text style={styles.summaryValue}>€{income.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Fixed Costs</Text>
          <Text style={[styles.summaryValue, styles.negative]}>-€{totalFixed.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.finalRow]}>
          <Text style={styles.summaryLabel}>Remaining</Text>
          <Text style={[styles.summaryValue, available >= 0 ? styles.positive : styles.negative]}>
            €{available.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  card: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.expense,
  },
  cardLabel: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  incomeValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.income,
  },
  accountValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  accountSubtext: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 8,
  },
  availableValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  positive: {
    color: Colors.positive,
  },
  negative: {
    color: Colors.negative,
  },
  subtext: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 8,
  },
  section: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  emptyText: {
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  expenseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardLight,
  },
  expenseName: {
    color: Colors.text,
    fontSize: 16,
    flex: 1,
  },
  expenseAmount: {
    color: Colors.expense,
    fontSize: 16,
    fontWeight: 'bold',
  },
  yearlyDetails: {
    alignItems: 'flex-end',
  },
  monthlyBreakdown: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    marginTop: 5,
    borderTopWidth: 2,
    borderTopColor: Colors.cardLight,
  },
  totalText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalAmount: {
    color: Colors.expense,
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryCard: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.income,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabel: {
    color: Colors.textMuted,
    fontSize: 16,
  },
  summaryValue: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  finalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.cardLight,
    marginTop: 8,
    paddingTop: 12,
  },
  bottomPadding: {
    height: 30,
  },
});