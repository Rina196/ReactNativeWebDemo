import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { colors } from './src/theme';

import LoginScreen from './src/screens/LoginScreen';
import SidebarNavigator from './src/navigation/Sidebarnavigator';
import SendMoneyScreen from './src/screens/SendMoneyScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import StockDetailScreen from './src/screens/StockDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: colors.accent,
            background: colors.bg,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
            notification: colors.accent,
          },
        }}
      >
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false, cardStyle: { backgroundColor: colors.bg } }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Main" component={SidebarNavigator} />
          <Stack.Screen name="SendMoney" component={SendMoneyScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="StockDetail" component={StockDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
