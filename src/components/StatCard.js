import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, radius, spacing } from '../theme';

export default function StatCard({ label, value, change, up, color, soft, delay = 0 }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 400, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 400, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.card, { opacity, transform: [{ translateY }], borderColor: colors.border }]}>
      <View style={[styles.iconDot, { backgroundColor: soft }]}>
        <View style={[styles.dot, { backgroundColor: color }]} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { fontFamily: 'Courier New' }]}>{value}</Text>
      <View style={styles.changeRow}>
        <Text style={[styles.changeArrow, { color: up ? colors.green : colors.red }]}>
          {up ? '↑' : '↓'}
        </Text>
        <Text style={[styles.change, { color: up ? colors.green : colors.red }]}>{change}</Text>
        <Text style={styles.changeSub}> vs last mo.</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    minWidth: '47%',
  },
  iconDot: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: colors.muted,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.text,
    marginBottom: 6,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeArrow: {
    fontSize: 12,
    fontWeight: '700',
    marginRight: 2,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
  changeSub: {
    fontSize: 11,
    color: colors.dimmed,
  },
});
