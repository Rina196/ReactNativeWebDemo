import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Platform, StatusBar,
} from 'react-native';
import { colors, spacing, radius } from '../theme';

const ALL_NOTIFICATIONS = [
  {
    id: '1', type: 'credit', icon: '💸', title: 'Salary Received',
    body: 'Your salary of $2,840 has been credited to your account.',
    time: '2 min ago', read: false, color: colors.green,
  },
  {
    id: '2', type: 'alert', icon: '⚠️', title: 'Budget Alert',
    body: 'Transport spending is at 83% of your monthly limit.',
    time: '1 hour ago', read: false, color: colors.amber,
  },
  {
    id: '3', type: 'market', icon: '📈', title: 'NVDA Up 4.7%',
    body: 'NVIDIA is up 4.7% today. Your holding gained +$186.',
    time: '3 hours ago', read: false, color: colors.accent,
  },
  {
    id: '4', type: 'debit', icon: '💳', title: 'Payment Processed',
    body: 'Netflix subscription of $15 auto-debited successfully.',
    time: 'Yesterday', read: true, color: colors.muted,
  },
  {
    id: '5', type: 'market', icon: '📉', title: 'TSLA Down 1.1%',
    body: 'Tesla dropped 1.1%. Your holding lost -$13.70.',
    time: 'Yesterday', read: true, color: colors.red,
  },
  {
    id: '6', type: 'info', icon: '🔒', title: 'New Login Detected',
    body: 'New sign-in from Mumbai, Maharashtra. Was this you?',
    time: '2 days ago', read: true, color: colors.purple,
  },
  {
    id: '7', type: 'credit', icon: '🎉', title: 'Cashback Earned',
    body: 'You earned $4.50 cashback on your last 3 transactions.',
    time: '3 days ago', read: true, color: colors.green,
  },
  {
    id: '8', type: 'info', icon: '🧾', title: 'Monthly Statement Ready',
    body: 'Your March 2025 statement is available to download.',
    time: '4 days ago', read: true, color: colors.accent,
  },
];

const FILTER_TABS = ['All', 'Unread', 'Transactions', 'Alerts'];

export default function NotificationsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS);
  const [filter, setFilter] = useState('All');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const dismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filtered = notifications.filter(n => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !n.read;
    if (filter === 'Transactions') return n.type === 'credit' || n.type === 'debit';
    if (filter === 'Alerts') return n.type === 'alert' || n.type === 'market';
    return true;
  });

  // Group by time
  const today = filtered.filter(n => n.time.includes('min') || n.time.includes('hour'));
  const yesterday = filtered.filter(n => n.time === 'Yesterday');
  const older = filtered.filter(n => n.time.includes('days') || n.time.includes('week'));

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        {unreadCount > 0 ? (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        ) : <View style={{ width: 80 }} />}
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTER_TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.filterTab, filter === tab && styles.filterTabActive]}
            onPress={() => setFilter(tab)}
          >
            <Text style={[styles.filterTabText, filter === tab && styles.filterTabTextActive]}>{tab}</Text>
            {tab === 'Unread' && unreadCount > 0 && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptyText}>No notifications in this category.</Text>
          </View>
        )}

        {today.length > 0 && <NotifGroup title="Today" items={today} markRead={markRead} dismiss={dismiss} />}
        {yesterday.length > 0 && <NotifGroup title="Yesterday" items={yesterday} markRead={markRead} dismiss={dismiss} />}
        {older.length > 0 && <NotifGroup title="Earlier" items={older} markRead={markRead} dismiss={dismiss} />}

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

function NotifGroup({ title, items, markRead, dismiss }) {
  return (
    <View style={groupStyles.wrap}>
      <Text style={groupStyles.title}>{title}</Text>
      {items.map(item => (
        <NotifCard key={item.id} item={item} markRead={markRead} dismiss={dismiss} />
      ))}
    </View>
  );
}

function NotifCard({ item, markRead, dismiss }) {
  return (
    <TouchableOpacity
      style={[cardStyles.card, !item.read && cardStyles.cardUnread]}
      onPress={() => markRead(item.id)}
      activeOpacity={0.8}
    >
      {!item.read && <View style={[cardStyles.unreadDot, { backgroundColor: item.color }]} />}

      <View style={[cardStyles.iconWrap, { backgroundColor: item.color + '18' }]}>
        <Text style={cardStyles.icon}>{item.icon}</Text>
      </View>

      <View style={cardStyles.body}>
        <View style={cardStyles.topRow}>
          <Text style={[cardStyles.title, !item.read && cardStyles.titleUnread]}>{item.title}</Text>
          <Text style={cardStyles.time}>{item.time}</Text>
        </View>
        <Text style={cardStyles.bodyText} numberOfLines={2}>{item.body}</Text>
      </View>

      <TouchableOpacity style={cardStyles.dismissBtn} onPress={() => dismiss(item.id)}>
        <Text style={cardStyles.dismissText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, gap: 10, marginBottom: spacing.sm,
    position: 'relative',
  },
  cardUnread: { borderColor: colors.surface2, backgroundColor: colors.surface2 },
  unreadDot: {
    position: 'absolute', top: 14, left: -4,
    width: 8, height: 8, borderRadius: 4,
  },
  iconWrap: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  icon: { fontSize: 18 },
  body: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  title: { fontSize: 13.5, fontWeight: '500', color: colors.muted },
  titleUnread: { fontWeight: '700', color: colors.text },
  time: { fontSize: 10.5, color: colors.dimmed },
  bodyText: { fontSize: 12.5, color: colors.dimmed, lineHeight: 18 },
  dismissBtn: { padding: 4, marginTop: -2 },
  dismissText: { fontSize: 12, color: colors.dimmed },
});

const groupStyles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  title: {
    fontSize: 11, fontWeight: '600', color: colors.dimmed,
    letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: spacing.sm,
  },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.md,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  backBtnText: { fontSize: 24, color: colors.text, marginTop: -2 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  badge: {
    backgroundColor: colors.red, width: 20, height: 20,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  markAllText: { fontSize: 12.5, color: colors.accent, fontWeight: '500' },
  filterRow: { paddingHorizontal: spacing.xl, gap: spacing.sm, paddingBottom: spacing.md },
  filterTab: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.full,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
  },
  filterTabActive: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  filterTabText: { fontSize: 13, color: colors.muted, fontWeight: '500' },
  filterTabTextActive: { color: colors.accent },
  tabBadge: {
    backgroundColor: colors.red, minWidth: 16, height: 16,
    borderRadius: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3,
  },
  tabBadgeText: { fontSize: 9, fontWeight: '700', color: '#fff' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl },
  empty: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyIcon: { fontSize: 36 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 13.5, color: colors.dimmed },
});
