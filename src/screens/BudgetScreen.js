import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Animated,
  TouchableOpacity, Platform, StatusBar,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';
import { budgets } from '../data';
import Card from '../components/Card';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CURRENT = 3;

export default function BudgetScreen() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT);

  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const totalBudget = budgets.reduce((s, b) => s + b.total, 0);
  const overallPct = Math.round((totalSpent / totalBudget) * 100);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Budget</Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Month selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.monthRow}
        >
          {MONTHS.map((m, i) => (
            <TouchableOpacity
              key={m}
              style={[styles.monthChip, selectedMonth === i && styles.monthChipActive]}
              onPress={() => setSelectedMonth(i)}
            >
              <Text style={[styles.monthText, selectedMonth === i && styles.monthTextActive]}>{m}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Overall progress card */}
        <Card style={styles.overallCard}>
          <View style={styles.overallHeader}>
            <View>
              <Text style={styles.overallLabel}>Overall Budget</Text>
              <Text style={styles.overallTitle}>{MONTHS[selectedMonth]} 2025</Text>
            </View>
            <View style={styles.overallRight}>
              <Text style={styles.overallPct}>{overallPct}%</Text>
              <Text style={styles.overallSub}>used</Text>
            </View>
          </View>
          <View style={styles.bigBarBg}>
            <AnimatedBar pct={overallPct} color={overallPct > 85 ? colors.red : overallPct > 65 ? colors.amber : colors.green} delay={0} />
          </View>
          <View style={styles.overallFooter}>
            <Text style={styles.overallSpent}>Spent: <Text style={{ color: colors.text, fontFamily: 'Courier New' }}>${totalSpent.toLocaleString()}</Text></Text>
            <Text style={styles.overallTotal}>Limit: <Text style={{ color: colors.text, fontFamily: 'Courier New' }}>${totalBudget.toLocaleString()}</Text></Text>
          </View>
        </Card>

        {/* Budget categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        {budgets.map((item, i) => (
          <BudgetCard key={item.id} item={item} delay={i * 100} />
        ))}

        {/* Add category */}
        <TouchableOpacity style={styles.addCat}>
          <Text style={styles.addCatText}>+ Add Category</Text>
        </TouchableOpacity>

        {/* Tips */}
        <Card style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Budget Insight</Text>
          <Text style={styles.tipText}>
            You're on track this month! Transport is nearing its limit at 83%.
            Consider using public transport for the remaining days to stay under budget.
          </Text>
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

function AnimatedBar({ pct, color, delay }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: pct,
      duration: 600,
      delay,
      useNativeDriver: false,
    }).start();
  }, [pct]);

  const width = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return <Animated.View style={[styles.barFill, { width, backgroundColor: color }]} />;
}

function BudgetCard({ item, delay }) {
  const pct = Math.round((item.spent / item.total) * 100);
  const remaining = item.total - item.spent;
  const isOver = pct > 85;

  return (
    <Card style={styles.budgetCard}>
      <View style={styles.budgetHeader}>
        <View style={[styles.budgetDot, { backgroundColor: item.color }]} />
        <Text style={styles.budgetLabel}>{item.label}</Text>
        <Text style={[styles.budgetPct, { color: isOver ? colors.red : item.color }]}>{pct}%</Text>
      </View>

      <View style={styles.barBg}>
        <AnimatedBar pct={pct} color={isOver ? colors.red : item.color} delay={delay} />
      </View>

      <View style={styles.budgetFooter}>
        <Text style={styles.budgetSpent}>
          <Text style={{ color: colors.text, fontFamily: 'Courier New' }}>${item.spent}</Text>
          <Text style={{ color: colors.dimmed }}> / ${item.total}</Text>
        </Text>
        <Text style={[styles.budgetRemain, { color: isOver ? colors.red : colors.muted }]}>
          {isOver ? '⚠ Over limit' : `$${remaining} left`}
        </Text>
      </View>
    </Card>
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
  editBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.md,
  },
  editBtnText: { fontSize: 13, color: colors.muted, fontWeight: '500' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, gap: spacing.md },
  monthRow: { gap: spacing.sm, paddingBottom: 4, paddingRight: spacing.xl },
  monthChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  monthChipActive: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  monthText: { fontSize: 12.5, color: colors.muted, fontWeight: '500' },
  monthTextActive: { color: colors.accent },
  overallCard: { },
  overallHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  overallLabel: { fontSize: 11, color: colors.dimmed, fontWeight: '500', letterSpacing: 0.5, marginBottom: 2 },
  overallTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  overallRight: { alignItems: 'flex-end' },
  overallPct: { fontSize: 28, fontWeight: '700', color: colors.text, letterSpacing: -0.5 },
  overallSub: { fontSize: 11, color: colors.dimmed, marginTop: -2 },
  bigBarBg: {
    height: 10,
    backgroundColor: colors.surface2,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  barFill: { height: '100%', borderRadius: 5 },
  overallFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  overallSpent: { fontSize: 12, color: colors.dimmed },
  overallTotal: { fontSize: 12, color: colors.dimmed },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.muted,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  budgetCard: { gap: spacing.sm },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  budgetDot: { width: 10, height: 10, borderRadius: 5 },
  budgetLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: colors.text },
  budgetPct: { fontSize: 13, fontWeight: '700', fontFamily: 'Courier New' },
  barBg: {
    height: 7,
    backgroundColor: colors.surface2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  budgetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetSpent: { fontSize: 12.5 },
  budgetRemain: { fontSize: 11.5 },
  addCat: {
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.lg,
    paddingVertical: 14,
    alignItems: 'center',
  },
  addCatText: { fontSize: 13.5, color: colors.muted, fontWeight: '500' },
  tipCard: { backgroundColor: colors.surface2 },
  tipTitle: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 },
  tipText: { fontSize: 13, color: colors.muted, lineHeight: 20 },
});
