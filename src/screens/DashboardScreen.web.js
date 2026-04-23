import React, { useRef, useEffect, useState } from 'react';
import {
  ScrollView, View, Text, StyleSheet, Animated,
  TouchableOpacity, Dimensions, Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { colors, spacing, radius, typography } from '../theme';
import { stats, chartData, activities } from '../data';
import StatCard from '../components/StatCard';
import LineChart from '../components/LineChart';
import DonutChart from '../components/DonutChart';
import Card from '../components/Card';

const LEGEND = [
  { label: 'Income', color: '#5B8DEF', dashed: false },
  { label: 'Expenses', color: '#EF4444', dashed: true },
];

export default function DashboardScreen({ navigation }) {
  const contentAnim = useRef(new Animated.Value(0)).current;
  const [windowWidth, setWindowWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWindowWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

    console.log("Dashboard web screen");


  useEffect(() => {
    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const isDesktop = windowWidth > 768;

  return (
    <View style={styles.root}>
      {/* ── Top bar ───────────────────────────────────────────────── */}
      <Animated.View style={[styles.topBar, { opacity: contentAnim }]}>
        <View style={styles.topBarLeft}>
          <View style={styles.greetingRow}>
            <Text style={styles.greeting}>Good morning</Text>
            <FontAwesome name="hand-peace-o" size={13} color={colors.muted} />
          </View>
          <Text style={styles.pageTitle}>Dashboard</Text>
        </View>

        <View style={styles.topBarRight}>
          {/* Notification bell */}
          <TouchableOpacity style={styles.iconBtn} accessibilityRole="button">
            <FontAwesome name="bell-o" size={15} color={colors.muted} />
          </TouchableOpacity>
          {/* Search */}
          <TouchableOpacity style={styles.iconBtn} accessibilityRole="button">
            <FontAwesome name="search" size={15} color={colors.muted} />
          </TouchableOpacity>
          {/* Avatar — only on non-desktop (desktop shows it in sidebar) */}
          {!isDesktop && (
            <TouchableOpacity style={styles.avatar} accessibilityRole="button">
              <Text style={styles.avatarText}>AK</Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      {/* ── Scrollable content ────────────────────────────────────── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          isDesktop && styles.contentDesktop,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Hero Card */}
        <Animated.View
          style={[
            styles.heroCard,
            isDesktop && styles.heroCardDesktop,
            {
              opacity: contentAnim,
              transform: [{
                translateY: contentAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [12, 0],
                }),
              }],
            },
          ]}
        >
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
          <View style={[styles.heroActions, isDesktop && styles.heroActionsDesktop]}>
            <TouchableOpacity
              style={[styles.heroBtn, { backgroundColor: colors.accent }]}
              accessibilityRole="button"
              accessibilityLabel="Send money"
            >
              <FontAwesome name="arrow-up" size={13} color="#fff" />
              <Text style={styles.heroBtnText}>Send</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.heroBtn, styles.heroBtnOutline]}
              accessibilityRole="button"
              accessibilityLabel="Receive money"
            >
              <FontAwesome name="arrow-down" size={13} color={colors.text} />
              <Text style={[styles.heroBtnText, { color: colors.text }]}>Receive</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.heroBtn, styles.heroBtnOutline]}
              accessibilityRole="button"
              accessibilityLabel="More options"
            >
              <FontAwesome name="ellipsis-h" size={13} color={colors.text} />
              <Text style={[styles.heroBtnText, { color: colors.text }]}>More</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Stats Grid */}
        <View style={[styles.statsGrid, isDesktop && styles.statsGridDesktop]}>
          {stats.map((s, i) => (
            <View
              key={s.id}
              style={[
                styles.statCardWrapper,
                isDesktop && styles.statCardWrapperDesktop,
              ]}
            >
              <StatCard {...s} delay={i * 80} />
            </View>
          ))}
        </View>

        {/* Bottom two-column row on desktop */}
        <View style={[styles.chartsRow, isDesktop && styles.chartsRowDesktop]}>

          {/* Cash Flow Chart */}
          <Card style={[styles.chartCard, isDesktop && styles.chartCardDesktop]}>
            <View style={[styles.cardHeader, isDesktop && styles.cardHeaderDesktop]}>
              <Text style={styles.cardTitle}>Cash Flow · 2025</Text>
              <View style={styles.legendRow}>
                {LEGEND.map((l) => (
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
          <Card style={isDesktop && styles.donutCardDesktop}>
            <Text style={[styles.cardTitle, { marginBottom: spacing.lg }]}>
              Spending Breakdown
            </Text>
            <DonutChart />
          </Card>
        </View>

        {/* Recent Activity */}
        <Card style={[styles.activityCard, isDesktop && styles.activityCardDesktop]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Recent Activity</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Activity')}
              accessibilityRole="link"
            >
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          {activities.slice(0, isDesktop ? 5 : 4).map((item) => (
            <ActivityRow key={item.id} item={item} />
          ))}
        </Card>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

// ─── Activity Row ─────────────────────────────────────────────────────────────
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
  const iconName = iconMap[item.icon] || 'circle';

  return (
    <View style={actStyles.row}>
      <View style={actStyles.iconWrap}>
        <FontAwesome name={iconName} size={17} color={colors.accent} />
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

// ─── Styles ───────────────────────────────────────────────────────────────────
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
  info: { flex: 1 },
  title: { fontSize: 13.5, fontWeight: '500', color: colors.text },
  sub: { fontSize: 11.5, color: colors.dimmed, marginTop: 1 },
  amount: { fontSize: 13.5, fontWeight: '700', fontFamily: 'Courier New' },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  // ── Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl * 1.5,
    paddingTop: Platform.OS === 'ios' ? 54 : 24,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topBarLeft: { gap: 2 },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  greeting: {
    fontSize: 12,
    color: colors.muted,
  },
  pageTitle: {
    ...typography.h2,
  },
  iconBtn: {
    width: 36,
    height: 36,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
    transition: Platform.OS === 'web' ? 'background 0.15s' : undefined,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },

  // ── Scroll
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  contentDesktop: {
    paddingHorizontal: spacing.xl * 1.5,
    maxWidth: 1400,
    alignSelf: 'center',
    width: '100%',
  },

  // ── Hero
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
  },
  heroCardDesktop: {
    paddingHorizontal: spacing.xl * 1.5,
    paddingVertical: spacing.xl * 1.2,
  },
  heroLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    letterSpacing: 1.4,
    color: colors.dimmed,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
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
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  heroDate: {
    fontSize: 11.5,
    color: colors.dimmed,
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  heroActionsDesktop: {
    gap: spacing.md,
    maxWidth: 400,
  },
  heroBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 10,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
    transition: Platform.OS === 'web'
      ? 'background-color 0.18s, transform 0.1s'
      : undefined,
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

  // ── Stats
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statsGridDesktop: {
    flexWrap: 'nowrap',
  },
  statCardWrapper: {
    width: '48%',
  },
  statCardWrapperDesktop: {
    flex: 1,
    width: undefined,
  },

  // ── Charts row
  chartsRow: {
    gap: spacing.md,
  },
  chartsRowDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  chartCard: {
    overflow: 'hidden',
  },
  chartCardDesktop: {
    flex: 1.6,
    minHeight: 320,
  },
  donutCardDesktop: {
    flex: 1,
    minHeight: 320,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardHeaderDesktop: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: 14.5,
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
  legendDashed: {
    opacity: 0.55,
  },
  legendLabel: {
    fontSize: 11,
    color: colors.muted,
  },

  // ── Activity
  activityCard: { gap: 0 },
  activityCardDesktop: { minHeight: 280 },
  seeAll: {
    fontSize: 12.5,
    color: colors.accent,
    fontWeight: '500',
    cursor: Platform.OS === 'web' ? 'pointer' : undefined,
  },
});