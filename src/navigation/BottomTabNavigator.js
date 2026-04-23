import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform, Dimensions } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import PortfolioScreen from '../screens/PortfolioScreen';
import ActivityScreen from '../screens/ActivityScreen';
import BudgetScreen from '../screens/BudgetScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, radius } from '../theme';

const Tab = createBottomTabNavigator();

const TABS = [
  {
    name: 'Home',
    icon: (active) => (
      <View style={[tabStyles.iconWrap, active && tabStyles.iconWrapActive]}>
        <View style={[tabStyles.gridIcon, active && { opacity: 1 }]}>
          {[0,1,2,3].map(i => (
            <View key={i} style={[tabStyles.gridDot, active && { backgroundColor: colors.accent }]} />
          ))}
        </View>
      </View>
    ),
  },
  {
    name: 'Portfolio',
    icon: (active) => (
      <View style={[tabStyles.iconWrap, active && tabStyles.iconWrapActive]}>
        <FontAwesome name="pie-chart" size={20} color={active ? colors.accent : colors.dimmed} />
      </View>
    ),
  },
  {
    name: 'Activity',
    icon: (active) => (
      <View style={[tabStyles.iconWrap, active && tabStyles.iconWrapActive]}>
        <FontAwesome name="history" size={20} color={active ? colors.accent : colors.dimmed} />
      </View>
    ),
  },
  {
    name: 'Budget',
    icon: (active) => (
      <View style={[tabStyles.iconWrap, active && tabStyles.iconWrapActive]}>
        <FontAwesome name="money" size={20} color={active ? colors.accent : colors.dimmed} />
      </View>
    ),
  },
  {
    name: 'Profile',
    icon: (active) => (
      <View style={[tabStyles.iconWrap, active && tabStyles.iconWrapActive]}>
        <FontAwesome name="user-circle" size={20} color={active ? colors.accent : colors.dimmed} />
      </View>
    ),
  },
];

function CustomTabBar({ state, descriptors, navigation }) {
  const [windowWidth, setWindowWidth] = useState(Dimensions.get('window').width);
  const isWeb = Platform.OS === 'web';
  const isDesktop = windowWidth > 768;
  const showTopNav = isWeb && isDesktop;

  React.useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWindowWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  return (
    <View style={[
      showTopNav ? tabStyles.topBar : tabStyles.bar,
      showTopNav && tabStyles.topBarContainer
    ]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = TABS[index];

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[
              showTopNav ? tabStyles.topNavBtn : tabStyles.tabBtn,
              isFocused && showTopNav && tabStyles.topNavBtnActive
            ]}
            activeOpacity={0.75}
          >
            {!showTopNav && tab.icon(isFocused)}
            <Text style={[
              showTopNav ? tabStyles.topNavLabel : tabStyles.tabLabel,
              isFocused && tabStyles.tabLabelActive
            ]}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  // Bottom tab bar (mobile)
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  
  // Top navigation bar (desktop web)
  topBarContainer: {
    maxWidth: 1400,
    alignSelf: 'center',
    width: '100%',
  },
  topBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 48,
    paddingTop: 16,
    paddingBottom: 16,
    gap: 32,
  },
  topNavBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  topNavBtnActive: {
    borderBottomColor: colors.accent,
  },
  topNavLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.dimmed,
    letterSpacing: 0.2,
  },
  
  // Icons (mobile only)
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: colors.accentSoft,
  },
  gridIcon: {
    width: 14,
    height: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    opacity: 0.45,
  },
  gridDot: {
    width: 5,
    height: 5,
    borderRadius: 1.5,
    backgroundColor: colors.muted,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.dimmed,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: colors.accent,
    fontWeight: '600',
  },
});

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Portfolio" component={PortfolioScreen} />
      <Tab.Screen name="Activity" component={ActivityScreen} />
      <Tab.Screen name="Budget" component={BudgetScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
