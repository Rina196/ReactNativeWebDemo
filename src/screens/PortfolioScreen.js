import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, StatusBar, Platform,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';
import { portfolio } from '../data';
import Card from '../components/Card';

const TABS = ['All', 'Stocks', 'Crypto', 'ETFs'];

export default function PortfolioScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const totalValue = portfolio.reduce((acc, p) => {
    const num = parseFloat(p.value.replace('$', '').replace(',', ''));
    return acc + num;
  }, 0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      <Animated.View style={[styles.header, { opacity: fadeIn }]}>
        <Text style={styles.headerTitle}>Portfolio</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Portfolio Value Card */}
        <Card style={styles.valueCard}>
          <Text style={styles.valueLabel}>PORTFOLIO VALUE</Text>
          <Text style={styles.valueText}>${totalValue.toLocaleString('en-US', { minimumFractionDigits: 0 })}</Text>
          <View style={styles.gainRow}>
            <View style={[styles.gainBadge, { backgroundColor: colors.greenSoft }]}>
              <Text style={[styles.gainText, { color: colors.green }]}>↑ +$3,241 today</Text>
            </View>
          </View>

          {/* Mini allocation bar */}
          <View style={styles.allocLabel}>
            <Text style={styles.allocText}>Allocation</Text>
          </View>
          <View style={styles.allocBar}>
            {portfolio.map((p, i) => {
              const val = parseFloat(p.value.replace('$', '').replace(',', ''));
              const pct = (val / totalValue) * 100;
              return (
                <View
                  key={p.id}
                  style={[styles.allocSegment, { flex: pct, backgroundColor: p.color }]}
                />
              );
            })}
          </View>
          <View style={styles.allocLegend}>
            {portfolio.map(p => (
              <View key={p.id} style={styles.allocLegendItem}>
                <View style={[styles.allocDot, { backgroundColor: p.color }]} />
                <Text style={styles.allocLegendText}>{p.ticker}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {TABS.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, activeTab === t && styles.tabActive]}
              onPress={() => setActiveTab(t)}
            >
              <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Holdings */}
        <Card noPad>
          {portfolio.map((item, i) => (
            <HoldingRow key={item.id} item={item} last={i === portfolio.length - 1} />
          ))}
        </Card>

        {/* Performance Section */}
        <Card>
          <Text style={styles.sectionTitle}>Performance Summary</Text>
          {[
            { label: 'Day P&L', value: '+$3,241', up: true },
            { label: 'Week P&L', value: '+$6,820', up: true },
            { label: 'Month P&L', value: '-$1,420', up: false },
            { label: 'Year P&L', value: '+$18,560', up: true },
            { label: 'Total Return', value: '+42.3%', up: true },
          ].map((row, i) => (
            <View key={i} style={styles.perfRow}>
              <Text style={styles.perfLabel}>{row.label}</Text>
              <Text style={[styles.perfValue, { color: row.up ? colors.green : colors.red }]}>{row.value}</Text>
            </View>
          ))}
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

function HoldingRow({ item, last }) {
  const val = parseFloat(item.value.replace('$', '').replace(',', ''));
  return (
    <TouchableOpacity style={[hStyles.row, !last && hStyles.border]}>
      <View style={[hStyles.logo, { backgroundColor: item.color + '22' }]}>
        <Text style={[hStyles.logoText, { color: item.color }]}>{item.ticker[0]}</Text>
      </View>
      <View style={hStyles.info}>
        <Text style={hStyles.name}>{item.name}</Text>
        <Text style={hStyles.detail}>{item.shares} shares · {item.price}</Text>
      </View>
      <View style={hStyles.right}>
        <Text style={hStyles.value}>{item.value}</Text>
        <View style={[hStyles.changeBadge, { backgroundColor: item.up ? colors.greenSoft : colors.redSoft }]}>
          <Text style={[hStyles.changeText, { color: item.up ? colors.green : colors.red }]}>
            {item.up ? '▲' : '▼'} {item.change}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const hStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 15,
    fontWeight: '700',
  },
  info: { flex: 1 },
  name: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  detail: { fontSize: 11.5, color: colors.dimmed, marginTop: 2 },
  right: { alignItems: 'flex-end', gap: 4 },
  value: { fontSize: 13.5, fontWeight: '700', color: colors.text, fontFamily: 'Courier New' },
  changeBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  changeText: { fontSize: 11, fontWeight: '600' },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.lg,
  },
  headerTitle: { ...typography.h2 },
  addBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.md,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, gap: spacing.md },
  valueCard: { },
  valueLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: colors.dimmed,
    marginBottom: 4,
  },
  valueText: {
    fontSize: 34,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -1,
    fontFamily: 'Courier New',
  },
  gainRow: { flexDirection: 'row', marginTop: 8, marginBottom: spacing.lg },
  gainBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  gainText: { fontSize: 12, fontWeight: '600' },
  allocLabel: { marginBottom: 6 },
  allocText: { fontSize: 11, color: colors.dimmed, fontWeight: '500', letterSpacing: 0.4 },
  allocBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    gap: 2,
  },
  allocSegment: { borderRadius: 2 },
  allocLegend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  allocLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  allocDot: { width: 7, height: 7, borderRadius: 4 },
  allocLegendText: { fontSize: 11, color: colors.muted },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  tabActive: { backgroundColor: colors.surface2 },
  tabText: { fontSize: 13, color: colors.muted, fontWeight: '500' },
  tabTextActive: { color: colors.text },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  perfRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  perfLabel: { fontSize: 13.5, color: colors.muted },
  perfValue: { fontSize: 13.5, fontWeight: '700', fontFamily: 'Courier New' },
});
