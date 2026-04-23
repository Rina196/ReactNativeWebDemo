import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Switch, Platform, StatusBar,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';
import Card from '../components/Card';

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: '👤', label: 'Personal Information', arrow: true },
      { icon: '🔒', label: 'Security & Password', arrow: true },
      { icon: '🪪', label: 'KYC Verification', badge: 'Verified', badgeColor: colors.green, arrow: false },
      { icon: '🏦', label: 'Linked Banks', sub: '3 accounts', arrow: true },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: '🔔', label: 'Notifications', toggle: true, key: 'notifications' },
      { icon: '🌙', label: 'Dark Mode', toggle: true, key: 'darkMode', defaultOn: true },
      { icon: '💱', label: 'Currency', sub: 'USD ($)', arrow: true },
      { icon: '🌐', label: 'Language', sub: 'English', arrow: true },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: '❓', label: 'Help Center', arrow: true },
      { icon: '💬', label: 'Live Chat', sub: 'Online now', arrow: true },
      { icon: '⭐', label: 'Rate the App', arrow: true },
      { icon: '📋', label: 'Terms & Privacy', arrow: true },
    ],
  },
];

export default function ProfileScreen() {
  const [toggles, setToggles] = useState({ notifications: true, darkMode: true });

  const toggle = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + Info */}
        <View style={styles.profileHero}>
          <View style={styles.avatarLg}>
            <Text style={styles.avatarText}>AK</Text>
          </View>
          <View style={styles.avatarBadge}>
            <Text style={styles.avatarBadgeText}>📸</Text>
          </View>
          <Text style={styles.profileName}>Arjun Kumar</Text>
          <Text style={styles.profileEmail}>arjun.kumar@example.com</Text>
          <View style={styles.planBadge}>
            <Text style={styles.planText}>⚡ Pro Plan</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Transactions', value: '248' },
            { label: 'Accounts', value: '3' },
            { label: 'Member Since', value: '2022' },
          ].map((s, i) => (
            <View key={i} style={[styles.statItem, i < 2 && styles.statBorder]}>
              <Text style={styles.statVal}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu sections */}
        {MENU_SECTIONS.map((section, si) => (
          <View key={si}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card noPad>
              {section.items.map((item, ii) => (
                <TouchableOpacity
                  key={ii}
                  style={[styles.menuRow, ii < section.items.length - 1 && styles.menuBorder]}
                  activeOpacity={item.toggle ? 1 : 0.7}
                >
                  <View style={styles.menuIcon}>
                    <Text style={{ fontSize: 16 }}>{item.icon}</Text>
                  </View>
                  <View style={styles.menuInfo}>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    {item.sub && <Text style={styles.menuSub}>{item.sub}</Text>}
                  </View>
                  {item.toggle && (
                    <Switch
                      value={toggles[item.key] ?? false}
                      onValueChange={() => toggle(item.key)}
                      trackColor={{ false: colors.surface2, true: colors.accentSoft }}
                      thumbColor={toggles[item.key] ? colors.accent : colors.dimmed}
                    />
                  )}
                  {item.badge && (
                    <View style={[styles.badge, { backgroundColor: colors.greenSoft }]}>
                      <Text style={[styles.badgeText, { color: item.badgeColor }]}>{item.badge}</Text>
                    </View>
                  )}
                  {item.arrow && (
                    <Text style={styles.arrow}>›</Text>
                  )}
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}

        {/* Sign out */}
        <TouchableOpacity style={styles.signOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>FinFlow v2.4.1 · Build 240</Text>
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.md,
  },
  headerTitle: { ...typography.h2 },
  editText: { fontSize: 14, color: colors.accent, fontWeight: '500' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, gap: spacing.md },
  profileHero: { alignItems: 'center', paddingVertical: spacing.md, position: 'relative' },
  avatarLg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.surface2,
  },
  avatarText: { fontSize: 26, fontWeight: '700', color: '#fff' },
  avatarBadge: {
    position: 'absolute',
    top: spacing.md + 52,
    left: '50%',
    marginLeft: 20,
    backgroundColor: colors.surface2,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.bg,
  },
  avatarBadgeText: { fontSize: 13 },
  profileName: { marginTop: spacing.md, fontSize: 20, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  profileEmail: { fontSize: 13.5, color: colors.muted, marginTop: 3 },
  planBadge: {
    marginTop: spacing.sm,
    backgroundColor: colors.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.accent + '44',
  },
  planText: { fontSize: 12, fontWeight: '600', color: colors.accent },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  statBorder: { borderRightWidth: 1, borderRightColor: colors.border },
  statVal: { fontSize: 18, fontWeight: '700', color: colors.text, fontFamily: 'Courier New' },
  statLabel: { fontSize: 10.5, color: colors.dimmed, marginTop: 2, fontWeight: '500' },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.dimmed,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
    marginTop: 4,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: 12,
  },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuInfo: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '500', color: colors.text },
  menuSub: { fontSize: 11.5, color: colors.dimmed, marginTop: 1 },
  arrow: { fontSize: 20, color: colors.dimmed },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: { fontSize: 11, fontWeight: '600' },
  signOut: {
    borderWidth: 1,
    borderColor: colors.redSoft,
    backgroundColor: colors.redSoft,
    borderRadius: radius.lg,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  signOutText: { fontSize: 14.5, fontWeight: '600', color: colors.red },
  version: { textAlign: 'center', fontSize: 11, color: colors.dimmed, paddingBottom: 4 },
});
