import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useFinance } from '../context/FinanceContext';
import { Colors } from '../theme/colors';

export default function CalendarScreen() {
  const {
    getYearlyCostsByMonth,
    getTotalMonthlyFixedCosts,
    getMonthlyExpenses,
  } = useFinance();

  const costsByMonth = getYearlyCostsByMonth();
  const monthlyExpenses = getMonthlyExpenses();
  const totalMonthlyFixed = getTotalMonthlyFixedCosts();

  const currentMonth = new Date().getMonth();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Yearly Cost Calendar</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          See when your yearly expenses are due. The fixed costs account accumulates €{totalMonthlyFixed.toFixed(2)} each month to cover these payments.
        </Text>
      </View>

      <View style={styles.monthlySection}>
        <Text style={styles.sectionTitle}>Monthly Recurring</Text>
        <View style={styles.monthlyCard}>
          {monthlyExpenses.length === 0 ? (
            <Text style={styles.emptyText}>No monthly expenses</Text>
          ) : (
            monthlyExpenses.map((expense) => (
              <View key={expense.id} style={styles.monthlyRow}>
                <Text style={styles.monthlyName}>{expense.name}</Text>
                <Text style={styles.monthlyAmount}>€{expense.amount.toFixed(2)}</Text>
              </View>
            ))
          )}
          <View style={styles.monthlyTotalRow}>
            <Text style={styles.monthlyTotalLabel}>Monthly Total</Text>
            <Text style={styles.monthlyTotalAmount}>
              €{monthlyExpenses.reduce((s, e) => s + e.amount, 0).toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.yearlySection}>
        <Text style={styles.sectionTitle}>Yearly Payments by Month</Text>
        {costsByMonth.map((monthData) => (
          <View
            key={monthData.month}
            style={[
              styles.monthCard,
              monthData.monthIndex === currentMonth && styles.currentMonthCard,
            ]}
          >
            <View style={styles.monthHeader}>
              <Text style={styles.monthName}>{monthData.month}</Text>
              {monthData.monthIndex === currentMonth && (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentBadgeText}>Current</Text>
                </View>
              )}
            </View>

            {monthData.expenses.length === 0 ? (
              <Text style={styles.noExpensesText}>No yearly payments</Text>
            ) : (
              <>
                {monthData.expenses.map((expense) => (
                  <View key={expense.id} style={styles.yearlyExpenseRow}>
                    <Text style={styles.yearlyExpenseName}>{expense.name}</Text>
                    <Text style={styles.yearlyExpenseAmount}>
                      €{expense.amount.toFixed(2)}
                    </Text>
                  </View>
                ))}
                <View style={styles.monthTotalRow}>
                  <Text style={styles.monthTotalLabel}>Month Total</Text>
                  <Text style={styles.monthTotalAmount}>
                    €{monthData.total.toFixed(2)}
                  </Text>
                </View>
              </>
            )}
          </View>
        ))}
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
  infoCard: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.vividTangerine,
  },
  infoText: {
    color: Colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  monthlySection: {
    margin: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
    marginLeft: 5,
  },
  monthlyCard: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 12,
  },
  emptyText: {
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  monthlyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardLight,
  },
  monthlyName: {
    color: Colors.text,
    fontSize: 15,
  },
  monthlyAmount: {
    color: Colors.expense,
    fontWeight: 'bold',
    fontSize: 15,
  },
  monthlyTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 2,
    borderTopColor: Colors.cardLight,
  },
  monthlyTotalLabel: {
    color: Colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  monthlyTotalAmount: {
    color: Colors.expense,
    fontWeight: 'bold',
    fontSize: 16,
  },
  yearlySection: {
    margin: 10,
  },
  monthCard: {
    backgroundColor: Colors.card,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  currentMonthCard: {
    borderWidth: 2,
    borderColor: Colors.income,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  monthName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  currentBadge: {
    backgroundColor: Colors.income,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  currentBadgeText: {
    color: Colors.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  noExpensesText: {
    color: Colors.textFaint,
    fontStyle: 'italic',
  },
  yearlyExpenseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  yearlyExpenseName: {
    color: Colors.inactive,
    fontSize: 15,
  },
  yearlyExpenseAmount: {
    color: Colors.expense,
    fontWeight: 'bold',
    fontSize: 15,
  },
  monthTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 5,
    borderTopWidth: 1,
    borderTopColor: Colors.cardLight,
  },
  monthTotalLabel: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  monthTotalAmount: {
    color: Colors.expense,
    fontWeight: 'bold',
    fontSize: 14,
  },
  bottomPadding: {
    height: 30,
  },
});