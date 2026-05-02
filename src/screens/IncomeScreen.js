import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFinance } from '../context/FinanceContext';
import { Colors } from '../theme/colors';

export default function IncomeScreen() {
  const { income, setIncome } = useFinance();
  const [amount, setAmount] = useState(income > 0 ? income.toString() : '');

  const handleSave = () => {
    setIncome(amount);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Monthly Net Income</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Enter your monthly net income</Text>
        <Text style={styles.subLabel}>
          This is the amount you receive after taxes and deductions
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.currency}>€</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={Colors.textFaint}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Income</Text>
        </TouchableOpacity>
      </View>

      {income > 0 && (
        <View style={styles.currentCard}>
          <Text style={styles.currentLabel}>Current Monthly Income</Text>
          <Text style={styles.currentValue}>€{income.toFixed(2)}</Text>
          <Text style={styles.yearlyEstimate}>
            Estimated yearly: €{(income * 12).toFixed(2)}
          </Text>
        </View>
      )}

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Tip</Text>
        <Text style={styles.infoText}>
          Your net income is what matters for budgeting. Make sure to use the amount that actually lands in your bank account each month.
        </Text>
      </View>
    </KeyboardAvoidingView>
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
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subLabel: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardLight,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  currency: {
    fontSize: 24,
    color: Colors.income,
    fontWeight: 'bold',
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 24,
    color: Colors.text,
    paddingVertical: 15,
  },
  saveButton: {
    backgroundColor: Colors.vividTangerine,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  currentCard: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.income,
  },
  currentLabel: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  currentValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.income,
  },
  yearlyEstimate: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: Colors.card,
    margin: 10,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.vividTangerine,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.vividTangerine,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});