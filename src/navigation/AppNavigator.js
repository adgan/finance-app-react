import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import DashboardScreen from '../screens/DashboardScreen';
import IncomeScreen from '../screens/IncomeScreen';
import ExpensesScreen from '../screens/ExpensesScreen';
import CalendarScreen from '../screens/CalendarScreen';
import { Colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

function TabIcon({ label, focused }) {
  return (
    <Text style={{ fontSize: 24, color: focused ? Colors.income : Colors.inactive }}>
      {label}
    </Text>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            let icon;
            switch (route.name) {
              case 'Dashboard':
                icon = '📊';
                break;
              case 'Income':
                icon = '💰';
                break;
              case 'Expenses':
                icon = '📝';
                break;
              case 'Calendar':
                icon = '📅';
                break;
            }
            return <TabIcon label={icon} focused={focused} />;
          },
          tabBarActiveTintColor: Colors.income,
          tabBarInactiveTintColor: Colors.inactive,
          headerStyle: {
            backgroundColor: Colors.background,
          },
          headerTintColor: Colors.text,
          tabBarStyle: {
            backgroundColor: Colors.background,
            borderTopColor: Colors.border,
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Income" component={IncomeScreen} />
        <Tab.Screen name="Expenses" component={ExpensesScreen} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}