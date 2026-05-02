import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { useFinance } from '../context/FinanceContext';
import { Colors } from '../theme/colors';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function ExpensesScreen() {
  const {
    expenses,
    addExpense,
    editExpense,
    deleteExpense,
    getMonthlyExpenses,
    getYearlyExpenses,
  } = useFinance();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('monthly');
  const [month, setMonth] = useState(0);

  const resetForm = () => {
    setName('');
    setAmount('');
    setFrequency('monthly');
    setMonth(0);
    setEditingId(null);
  };

  const handleAdd = () => {
    if (!name.trim() || !amount.trim()) {
      Alert.alert('Error', 'Please enter both name and amount');
      return;
    }

    const expenseData = {
      name: name.trim(),
      amount,
      frequency,
      month: frequency === 'yearly' ? month : undefined,
    };

    if (editingId) {
      editExpense({ ...expenseData, id: editingId });
    } else {
      addExpense(expenseData);
    }

    resetForm();
    setModalVisible(false);
  };

  const handleEdit = (expense) => {
    setEditingId(expense.id);
    setName(expense.name);
    setAmount(expense.amount.toString());
    setFrequency(expense.frequency);
    setMonth(expense.month || 0);
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
      ]
    );
  };

  const monthlyExpenses = getMonthlyExpenses();
  const yearlyExpenses = getYearlyExpenses();

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Expenses</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monthly Expenses</Text>
          {monthlyExpenses.length === 0 ? (
            <Text style={styles.emptyText}>No monthly expenses</Text>
          ) : (
            monthlyExpenses.map((expense) => (
              <View key={expense.id} style={styles.expenseCard}>
                <View style={styles.expenseInfo}>
                  <Text style={styles.expenseName}>{expense.name}</Text>
                  <Text style={styles.expenseAmount}>€{expense.amount.toFixed(2)}/mo</Text>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEdit(expense)}
                  >
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(expense.id)}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Yearly Expenses</Text>
          {yearlyExpenses.length === 0 ? (
            <Text style={styles.emptyText}>No yearly expenses</Text>
          ) : (
            yearlyExpenses.map((expense) => (
              <View key={expense.id} style={styles.expenseCard}>
                <View style={styles.expenseInfo}>
                  <Text style={styles.expenseName}>{expense.name}</Text>
                  <View>
                    <Text style={styles.expenseAmount}>€{expense.amount.toFixed(2)}/yr</Text>
                    <Text style={styles.monthlyBreakdown}>
                      €{(expense.amount / 12).toFixed(2)}/mo — Due in {MONTHS[expense.month || 0]}
                    </Text>
                  </View>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEdit(expense)}
                  >
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(expense.id)}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingId ? 'Edit Expense' : 'Add Expense'}
            </Text>

            <Text style={styles.inputLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Netflix, Insurance"
              placeholderTextColor={Colors.textFaint}
            />

            <Text style={styles.inputLabel}>Amount (€)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={Colors.textFaint}
            />

            <Text style={styles.inputLabel}>Frequency</Text>
            <View style={styles.frequencyContainer}>
              <TouchableOpacity
                style={[
                  styles.frequencyButton,
                  frequency === 'monthly' && styles.frequencyButtonActive,
                ]}
                onPress={() => setFrequency('monthly')}
              >
                <Text
                  style={[
                    styles.frequencyButtonText,
                    frequency === 'monthly' && styles.frequencyButtonTextActive,
                  ]}
                >
                  Monthly
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.frequencyButton,
                  frequency === 'yearly' && styles.frequencyButtonActive,
                ]}
                onPress={() => setFrequency('yearly')}
              >
                <Text
                  style={[
                    styles.frequencyButtonText,
                    frequency === 'yearly' && styles.frequencyButtonTextActive,
                  ]}
                >
                  Yearly
                </Text>
              </TouchableOpacity>
            </View>

            {frequency === 'yearly' && (
              <>
                <Text style={styles.inputLabel}>Payment Month</Text>
                <View style={styles.monthsContainer}>
                  {MONTHS.map((m, index) => (
                    <TouchableOpacity
                      key={m}
                      style={[
                        styles.monthButton,
                        month === index && styles.monthButtonActive,
                      ]}
                      onPress={() => setMonth(index)}
                    >
                      <Text
                        style={[
                          styles.monthButtonText,
                          month === index && styles.monthButtonTextActive,
                        ]}
                      >
                        {m.slice(0, 3)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  resetForm();
                  setModalVisible(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleAdd}>
                <Text style={styles.saveButtonText}>
                  {editingId ? 'Update' : 'Add'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  expenseCard: {
    backgroundColor: Colors.cardLight,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  expenseInfo: {
    marginBottom: 10,
  },
  expenseName: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  expenseAmount: {
    color: Colors.expense,
    fontSize: 16,
    fontWeight: 'bold',
  },
  monthlyBreakdown: {
    color: Colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    backgroundColor: Colors.stormyTeal,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 10,
  },
  editButtonText: {
    color: Colors.text,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: Colors.negative,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: Colors.text,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.vividTangerine,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    fontSize: 30,
    color: Colors.text,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 100,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 20,
  },
  inputLabel: {
    color: Colors.textMuted,
    fontSize: 14,
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: Colors.cardLight,
    color: Colors.text,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  frequencyContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.cardLight,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  frequencyButtonActive: {
    backgroundColor: Colors.expense,
  },
  frequencyButtonText: {
    color: Colors.textMuted,
    fontWeight: 'bold',
  },
  frequencyButtonTextActive: {
    color: Colors.text,
  },
  monthsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  monthButton: {
    width: '23%',
    margin: '1%',
    paddingVertical: 10,
    backgroundColor: Colors.cardLight,
    borderRadius: 8,
    alignItems: 'center',
  },
  monthButtonActive: {
    backgroundColor: Colors.expense,
  },
  monthButtonText: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  monthButtonTextActive: {
    color: Colors.text,
    fontWeight: 'bold',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: Colors.border,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: Colors.income,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});