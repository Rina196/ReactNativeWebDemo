import React, { useRef, useEffect } from 'react';
import {
  ScrollView, View, Text, StyleSheet, Animated,
  TouchableOpacity, StatusBar, Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { colors, spacing, radius, typography } from '../theme';
import { stats, chartData, activities } from '../data';
import StatCard from '../components/StatCard';
import LineChart from '../components/LineChart';
import DonutChart from '../components/DonutChart';
import Card from '../components/Card';

const LEGEND = [
  { label: 'Income',   color: '#5B8DEF', dashed: false },
  { label: 'Expenses', color: '#EF4444', dashed: true  },
];

export default function DashboardScreen({ navigation }) {
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  console.log("Dashboard screen normal");

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: headerAnim }]}>
        <View>
          <View style={styles.greetingRow}>
            <Text style={styles.greeting}>Good morning</Text>
            <FontAwesome name="hand-peace-o" size={14} color={colors.muted} />
          </View>
          <Text style={styles.headerTitle}>Dashboard</Text>
        </View>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>AK</Text>
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>TOTAL BALANCE</Text>
          <Text style={styles.heroValue}>$84,291.00</Text>
          <View style={styles.heroMeta}>
            <View style={[styles.heroBadge, { backgroundColor: colors.greenSoft }]}>
              <Text style={[styles.heroBadgeText, { color: colors.green }]}>
                ↑ 12.4% this month
              </Text>
            </View>
            <Text style={styles.heroDate}>As of Apr 21, 2025</Text>
          </View>
          <View style={styles.heroActions}>
            <TouchableOpacity style={[styles.heroBtn, { backgroundColor: colors.accent }]}>
              <FontAwesome name="arrow-up" size={14} color="#fff" />
              <Text style={styles.heroBtnText}>Send</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.heroBtn, styles.heroBtnOutline]}>
              <FontAwesome name="arrow-down" size={14} color={colors.text} />
              <Text style={[styles.heroBtnText, { color: colors.text }]}>Receive</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.heroBtn, styles.heroBtnOutline]}>
              <FontAwesome name="ellipsis-h" size={14} color={colors.text} />
              <Text style={[styles.heroBtnText, { color: colors.text }]}>More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stat Cards — 2-column grid */}
        <View style={styles.statsGrid}>
          {stats.map((s, i) => (
            <View key={s.id} style={styles.statCardWrapper}>
              <StatCard {...s} delay={i * 80} />
            </View>
          ))}
        </View>

        {/* Cash Flow Chart */}
        <Card style={styles.chartCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Cash Flow · 2025</Text>
            <View style={styles.legendRow}>
              {LEGEND.map(l => (
                <View key={l.label} style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendLine,
                      { backgroundColor: l.color },
                      l.dashed && styles.legendDashed,
                    ]}
                  />
                  <Text style={styles.legendLabel}>{l.label}</Text>
                </View>
              ))}
            </View>
          </View>
          <LineChart
            income={chartData.income}
            expenses={chartData.expenses}
            labels={chartData.labels}
          />
        </Card>

        {/* Spending Breakdown */}
        <Card>
          <Text style={[styles.cardTitle, { marginBottom: spacing.lg }]}>
            Spending Breakdown
          </Text>
          <DonutChart />
        </Card>

        {/* Recent Activity */}
        <Card style={styles.activityCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Activity')}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          {activities.slice(0, 4).map(item => (
            <ActivityRow key={item.id} item={item} />
          ))}
        </Card>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

function ActivityRow({ item }) {
  const iconMap = {
    '💼': 'briefcase',
    '🍔': 'cutlery',
    '🎬': 'film',
    '💻': 'laptop',
    '💳': 'credit-card',
    '📦': 'cube',
    '📈': 'line-chart',
    '⚡': 'bolt',
  };

  return (
    <View style={actStyles.row}>
      <View style={actStyles.iconWrap}>
        <FontAwesome
          name={iconMap[item.icon] || 'circle'}
          size={18}
          color={colors.accent}
        />
      </View>
      <View style={actStyles.info}>
        <Text style={actStyles.title}>{item.title}</Text>
        <Text style={actStyles.sub}>{item.subtitle}</Text>
      </View>
      <Text style={[actStyles.amount, { color: item.positive ? colors.green : colors.red }]}>
        {item.amount}
      </Text>
    </View>
  );
}

const actStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info:   { flex: 1 },
  title:  { fontSize: 13.5, fontWeight: '500', color: colors.text },
  sub:    { fontSize: 11.5, color: colors.dimmed, marginTop: 1 },
  amount: { fontSize: 13.5, fontWeight: '700', fontFamily: 'Courier New' },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.lg,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  greeting: {
    fontSize: 12.5,
    color: colors.muted,
    marginBottom: 2,
  },
  headerTitle: {
    ...typography.h2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },

  // Scroll
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },

  // Hero
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginBottom: 4,
  },
  heroLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: colors.dimmed,
    marginBottom: spacing.xs,
  },
  heroValue: {
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -1,
    color: colors.text,
    fontFamily: 'Courier New',
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  heroBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  heroBadgeText: { fontSize: 12, fontWeight: '600' },
  heroDate:      { fontSize: 11.5, color: colors.dimmed },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  heroBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 10,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  heroBtnOutline: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
  },
  heroBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },

  // Stats grid — 2 columns
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statCardWrapper: {
    width: '48%',
  },

  // Cards
  chartCard:    { overflow: 'hidden' },
  activityCard: { gap: 0 },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.2,
  },
  legendRow: {
    flexDirection: 'row',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendLine: {
    width: 16,
    height: 2,
    borderRadius: 1,
  },
  legendDashed: { opacity: 0.6 },
  legendLabel:  { fontSize: 11, color: colors.muted },

  seeAll: {
    fontSize: 12.5,
    color: colors.accent,
    fontWeight: '500',
  },
});