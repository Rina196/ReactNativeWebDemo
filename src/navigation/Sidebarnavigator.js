import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
  ScrollView,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import PortfolioScreen from '../screens/PortfolioScreen';
import ActivityScreen from '../screens/ActivityScreen';
import BudgetScreen from '../screens/BudgetScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors, radius } from '../theme';

const Tab = createBottomTabNavigator();

// ─── Tab definitions ──────────────────────────────────────────────────────────
const TABS = [
  { name: 'Home',      label: 'Dashboard', icon: 'th-large',    section: 'main' },
  { name: 'Portfolio', label: 'Portfolio',  icon: 'pie-chart',   section: 'main' },
  { name: 'Activity',  label: 'Activity',   icon: 'history',     section: 'main', badge: 4 },
  { name: 'Budget',    label: 'Budget',     icon: 'money',       section: 'main' },
  { name: 'Profile',   label: 'Profile',    icon: 'user-circle', section: 'account' },
];

// ─── Reusable hook ────────────────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(Dimensions.get('window').width);
  React.useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) =>
      setWidth(window.width),
    );
    return () => sub?.remove();
  }, []);
  return width;
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ state, navigation }) {
  const [hovered, setHovered] = useState(null);

  const mainTabs    = TABS.filter(t => t.section === 'main');
  const accountTabs = TABS.filter(t => t.section === 'account');

  const renderItem = (tab) => {
    const routeIndex = TABS.findIndex(t => t.name === tab.name);
    const isFocused  = state.index === routeIndex;
    const isHovered  = hovered === tab.name;

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: state.routes[routeIndex].key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(tab.name);
      }
    };

    return (
      <TouchableOpacity
        key={tab.name}
        onPress={onPress}
        activeOpacity={0.8}
        style={[
          sideStyles.navItem,
          isFocused  && sideStyles.navItemActive,
          isHovered && !isFocused && sideStyles.navItemHovered,
        ]}
        {...(Platform.OS === 'web'
          ? {
              onMouseEnter: () => setHovered(tab.name),
              onMouseLeave: () => setHovered(null),
            }
          : {})}
        accessibilityRole="button"
        accessibilityState={{ selected: isFocused }}
      >
        <View style={[sideStyles.iconWrap, isFocused && sideStyles.iconWrapActive]}>
          <FontAwesome
            name={tab.icon}
            size={15}
            color={
              isFocused  ? colors.accent :
              isHovered  ? colors.text   :
              colors.muted
            }
          />
        </View>
        <Text style={[sideStyles.navLabel, isFocused && sideStyles.navLabelActive]}>
          {tab.label}
        </Text>
        {tab.badge ? (
          <View style={sideStyles.badge}>
            <Text style={sideStyles.badgeText}>{tab.badge}</Text>
          </View>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View style={sideStyles.sidebar}>
      {/* ── Logo ── */}
      <View style={sideStyles.logoRow}>
        <View style={sideStyles.logoMark}>
          <Text style={sideStyles.logoMarkText}>AK</Text>
        </View>
        <Text style={sideStyles.logoName}>Finboard</Text>
      </View>

      {/* ── Nav ── */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={sideStyles.navContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={sideStyles.sectionLabel}>Main</Text>
        {mainTabs.map(renderItem)}

        <Text style={[sideStyles.sectionLabel, { marginTop: 20 }]}>Account</Text>
        {accountTabs.map(renderItem)}

        <Text style={[sideStyles.sectionLabel, { marginTop: 20 }]}>More</Text>
        {[
          { key: 'settings', label: 'Settings', icon: 'cog' },
          { key: 'help',     label: 'Help',     icon: 'question-circle' },
        ].map(item => (
          <TouchableOpacity key={item.key} style={sideStyles.navItem} activeOpacity={0.8}>
            <View style={sideStyles.iconWrap}>
              <FontAwesome name={item.icon} size={15} color={colors.muted} />
            </View>
            <Text style={sideStyles.navLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── User card ── */}
      <View style={sideStyles.userSection}>
        <TouchableOpacity style={sideStyles.userCard} activeOpacity={0.8}>
          <View style={sideStyles.userAvatar}>
            <Text style={sideStyles.userAvatarText}>AK</Text>
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={sideStyles.userName} numberOfLines={1}>Aryan Kumar</Text>
            <Text style={sideStyles.userRole}>Pro Plan</Text>
          </View>
          <FontAwesome name="ellipsis-h" size={12} color={colors.dimmed} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Bottom tab bar (mobile) ──────────────────────────────────────────────────
function BottomBar({ state, navigation }) {
  return (
    <View style={botStyles.bar}>
      {TABS.map((tab, index) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: state.routes[index].key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(tab.name);
        };

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            style={botStyles.tabBtn}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
          >
            <View style={[botStyles.iconWrap, isFocused && botStyles.iconWrapActive]}>
              <FontAwesome
                name={tab.icon}
                size={19}
                color={isFocused ? colors.accent : colors.dimmed}
              />
              {tab.badge ? (
                <View style={botStyles.badge}>
                  <Text style={botStyles.badgeText}>{tab.badge}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[botStyles.tabLabel, isFocused && botStyles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Navigator ───────────────────────────────────────────────────────────────
// KEY FIX: The sidebar must live OUTSIDE Tab.Navigator in a flex-row wrapper.
// Tab.Navigator's tabBar slot always renders below/above the screen — it cannot
// be a left sidebar. So we:
//   1. Render the outer shell as a flex-row View.
//   2. Put <Sidebar> as the first child (desktop only).
//   3. Put <Tab.Navigator> as the second child (flex: 1).
//   4. Pass tabBar={() => null} on desktop so no bottom bar appears.
// ─────────────────────────────────────────────────────────────────────────────
export default function SidebarNavigator() {
  const width     = useWindowWidth();
  const isDesktop = Platform.OS === 'web' && width > 768;

  // We capture Tab.Navigator's internal state/navigation so we can pass them
  // to the Sidebar that lives outside the navigator tree.
  const [tabNavProps, setTabNavProps] = useState(null);

  return (
    <View style={[rootStyles.shell, isDesktop && rootStyles.shellRow]}>

      {/* ── Sidebar (desktop only) ──────────────────────────────── */}
      {isDesktop && tabNavProps && (
        <Sidebar
          state={tabNavProps.state}
          navigation={tabNavProps.navigation}
        />
      )}

      {/* ── Tab Navigator (fills remaining space) ───────────────── */}
      <View style={{ flex: 1 }}>
        <Tab.Navigator
          screenOptions={{ headerShown: false }}
          tabBar={(props) => {
            // Capture navigator state every render so the external Sidebar
            // stays in sync. Use requestAnimationFrame to avoid setState
            // during the render cycle.
            requestAnimationFrame(() => {
              setTabNavProps(prev => {
                if (
                  !prev ||
                  prev.state.index !== props.state.index ||
                  prev.state.routes.length !== props.state.routes.length
                ) {
                  return props;
                }
                return prev;
              });
            });

            // Desktop → no bottom bar (sidebar rendered above)
            if (isDesktop) return null;

            // Mobile → standard bottom bar
            return (
              <BottomBar
                state={props.state}
                navigation={props.navigation}
              />
            );
          }}
        >
          <Tab.Screen name="Home"      component={DashboardScreen} />
          <Tab.Screen name="Portfolio" component={PortfolioScreen} />
          <Tab.Screen name="Activity"  component={ActivityScreen}  />
          <Tab.Screen name="Budget"    component={BudgetScreen}    />
          <Tab.Screen name="Profile"   component={ProfileScreen}   />
        </Tab.Navigator>
      </View>
    </View>
  );
}

// ─── Root shell styles ────────────────────────────────────────────────────────
const rootStyles = StyleSheet.create({
  shell:    { flex: 1, flexDirection: 'column' },
  shellRow: { flexDirection: 'row' },
});

// ─── Sidebar styles ───────────────────────────────────────────────────────────
const sideStyles = StyleSheet.create({
  sidebar: {
    width: 220,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    flexDirection: 'column',
    paddingBottom: 16,
    // Must stretch full height — on web use height 100%, on native alignSelf
    ...(Platform.OS === 'web'
      ? { height: '100%' }
      : { alignSelf: 'stretch' }),
  },

  // Logo
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoMark: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoMarkText: { fontSize: 13, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  logoName:     { fontSize: 15, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },

  // Nav list
  navContent: {
    paddingHorizontal: 12,
    paddingTop: 18,
    paddingBottom: 8,
  },
  sectionLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: colors.dimmed,
    textTransform: 'uppercase',
    paddingHorizontal: 8,
    marginBottom: 6,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 2,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {}),
  },
  navItemActive:  { backgroundColor: colors.accentSoft },
  navItemHovered: { backgroundColor: colors.surface2 },

  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: colors.accentSoft },

  navLabel:       { flex: 1, fontSize: 13.5, fontWeight: '500', color: colors.muted },
  navLabelActive: { color: colors.accent, fontWeight: '600' },

  badge: {
    backgroundColor: colors.accent,
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 18,
    alignItems: 'center',
  },
  badgeText: { fontSize: 9, fontWeight: '700', color: '#fff' },

  // User card
  userSection: {
    paddingHorizontal: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 10,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {}),
  },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  userAvatarText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  userName:       { fontSize: 13, fontWeight: '600', color: colors.text },
  userRole:       { fontSize: 11, color: colors.dimmed, marginTop: 1 },
});

// ─── Bottom bar styles ────────────────────────────────────────────────────────
const botStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tabBtn:         { flex: 1, alignItems: 'center', gap: 3 },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconWrapActive: { backgroundColor: colors.accentSoft },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText:      { fontSize: 8, fontWeight: '700', color: '#fff' },
  tabLabel:       { fontSize: 10, fontWeight: '500', color: colors.dimmed, letterSpacing: 0.2 },
  tabLabelActive: { color: colors.accent, fontWeight: '600' },
});