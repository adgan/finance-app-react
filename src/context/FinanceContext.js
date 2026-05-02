import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FinanceContext = createContext();

const initialState = {
  income: 0,
  expenses: [],
  fixedCostsAccount: {
    balance: 0,
    transactions: [],
  },
};

function financeReducer(state, action) {
  switch (action.type) {
    case 'SET_INCOME':
      return { ...state, income: action.payload };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'EDIT_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.payload.id ? action.payload : e
        ),
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload),
      };
    case 'SET_FIXED_COSTS_ACCOUNT':
      return { ...state, fixedCostsAccount: action.payload };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  useEffect(() => {
    loadState();
  }, []);

  useEffect(() => {
    saveState();
  }, [state]);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem('financeData');
      if (saved) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(saved) });
      }
    } catch (e) {
      console.error('Failed to load state', e);
    }
  };

  const saveState = async () => {
    try {
      await AsyncStorage.setItem('financeData', JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state', e);
    }
  };

  const setIncome = (amount) => {
    dispatch({ type: 'SET_INCOME', payload: parseFloat(amount) || 0 });
  };

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      amount: parseFloat(expense.amount) || 0,
    };
    dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
  };

  const editExpense = (expense) => {
    dispatch({ type: 'EDIT_EXPENSE', payload: expense });
  };

  const deleteExpense = (id) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const getMonthlyExpenses = () => {
    return state.expenses.filter((e) => e.frequency === 'monthly');
  };

  const getYearlyExpenses = () => {
    return state.expenses.filter((e) => e.frequency === 'yearly');
  };

  const getTotalMonthlyFixedCosts = () => {
    const monthly = getMonthlyExpenses().reduce((sum, e) => sum + e.amount, 0);
    const yearlyMonthly = getYearlyExpenses().reduce(
      (sum, e) => sum + e.amount / 12,
      0
    );
    return monthly + yearlyMonthly;
  };

  const getAvailableMoney = () => {
    return state.income - getTotalMonthlyFixedCosts();
  };

  const getYearlyCostsByMonth = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const costsByMonth = months.map((name, index) => ({
      month: name,
      monthIndex: index,
      expenses: [],
      total: 0,
    }));

    getYearlyExpenses().forEach((expense) => {
      const monthIndex = expense.month || 0;
      costsByMonth[monthIndex].expenses.push(expense);
      costsByMonth[monthIndex].total += expense.amount;
    });

    return costsByMonth;
  };

  const getFixedCostsAccountBalance = () => {
    const monthlyAllocation = getTotalMonthlyFixedCosts();
    const totalYearlyDueThisMonth = getYearlyCostsByMonth().reduce(
      (sum, m) => sum + m.total,
      0
    );
    return monthlyAllocation * 12 - totalYearlyDueThisMonth;
  };

  return (
    <FinanceContext.Provider
      value={{
        ...state,
        setIncome,
        addExpense,
        editExpense,
        deleteExpense,
        getMonthlyExpenses,
        getYearlyExpenses,
        getTotalMonthlyFixedCosts,
        getAvailableMoney,
        getYearlyCostsByMonth,
        getFixedCostsAccountBalance,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}
