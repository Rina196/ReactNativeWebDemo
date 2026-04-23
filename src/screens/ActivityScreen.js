import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, Platform, StatusBar,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';
import { activities } from '../data';

const FILTERS = ['All', 'Income', 'Food', 'Finance', 'Shopping', 'Entertainment'];

export default function ActivityScreen() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = activities.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || a.category === filter;
    return matchSearch && matchFilter;
  });

  const totalIn = activities.filter(a => a.positive)
    .reduce((s, a) => s + parseFloat(a.amount.replace(/[^0-9.]/g, '')), 0);
  const totalOut = activities.filter(a => !a.positive)
    .reduce((s, a) => s + parseFloat(a.amount.replace(/[^0-9.]/g, '')), 0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transactions</Text>
      </View>

      {/* Summary Row */}
      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { borderColor: colors.greenSoft }]}>
          <Text style={styles.summaryLabel}>Money In</Text>
          <Text style={[styles.summaryVal, { color: colors.green }]}>+${totalIn.toLocaleString()}</Text>
        </View>
        <View style={[styles.summaryCard, { borderColor: colors.redSoft }]}>
          <Text style={styles.summaryLabel}>Money Out</Text>
          <Text style={[styles.summaryVal, { color: colors.red }]}>-${totalOut.toLocaleString()}</Text>
        </View>
        <View style={[styles.summaryCard, { borderColor: colors.accentSoft }]}>
          <Text style={styles.summaryLabel}>Net Flow</Text>
          <Text style={[styles.summaryVal, { color: colors.accent }]}>
            +${(totalIn - totalOut).toLocaleString()}
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search transactions..."
          placeholderTextColor={colors.dimmed}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>No transactions found</Text>
          </View>
        ) : (
          filtered.map((item) => (
            <TransactionRow key={item.id} item={item} />
          ))
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

function TransactionRow({ item }) {
  return (
    <TouchableOpacity style={rowStyles.row}>
      <View style={rowStyles.iconWrap}>
        <Text style={rowStyles.icon}>{item.icon}</Text>
      </View>
      <View style={rowStyles.info}>
        <Text style={rowStyles.title}>{item.title}</Text>
        <View style={rowStyles.metaRow}>
          <Text style={rowStyles.sub}>{item.subtitle}</Text>
          <View style={[rowStyles.catBadge, { backgroundColor: colors.surface2 }]}>
            <Text style={rowStyles.catText}>{item.category}</Text>
          </View>
        </View>
      </View>
      <View style={rowStyles.right}>
        <Text style={[rowStyles.amount, { color: item.positive ? colors.green : colors.red }]}>
          {item.amount}
        </Text>
        <Text style={rowStyles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: { fontSize: 18 },
  info: { flex: 1 },
  title: { fontSize: 13.5, fontWeight: '500', color: colors.text },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 3 },
  sub: { fontSize: 11, color: colors.dimmed },
  catBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
  },
  catText: { fontSize: 10, fontWeight: '500', color: colors.muted },
  right: { alignItems: 'flex-end', gap: 6 },
  amount: { fontSize: 14, fontWeight: '700', fontFamily: 'Courier New' },
  arrow: { fontSize: 16, color: colors.dimmed },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.md,
  },
  headerTitle: { ...typography.h2 },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.sm,
    alignItems: 'center',
  },
  summaryLabel: { fontSize: 10, color: colors.dimmed, fontWeight: '500', marginBottom: 3 },
  summaryVal: { fontSize: 13, fontWeight: '700', fontFamily: 'Courier New' },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: spacing.xl,
    paddingHorizontal: 12,
    marginBottom: spacing.sm,
    height: 42,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    height: '100%',
  },
  clearBtn: { fontSize: 13, color: colors.dimmed, padding: 4 },
  filterRow: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  chipText: { fontSize: 12.5, color: colors.muted, fontWeight: '500' },
  chipTextActive: { color: colors.accent },
  list: { flex: 1 },
  listContent: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 32, marginBottom: 12 },
  emptyText: { fontSize: 14, color: colors.dimmed },
});
