import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { G, Path, Circle } from 'react-native-svg';
import { colors } from '../theme';

const SEGMENTS = [
  { label: 'Housing', pct: 38, color: '#5B8DEF' },
  { label: 'Food', pct: 22, color: '#22C55E' },
  { label: 'Transport', pct: 14, color: '#F59E0B' },
  { label: 'Entertain', pct: 8, color: '#7C3AED' },
  { label: 'Savings', pct: 18, color: '#8B93A8' },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y}`;
}

export default function DonutChart() {
  const cx = 80, cy = 80, outer = 65, inner = 48;
  let angle = 0;

  return (
    <View style={styles.wrap}>
      <Svg width={160} height={160} viewBox="0 0 160 160">
        {SEGMENTS.map((seg, i) => {
          const sweep = (seg.pct / 100) * 360;
          const start = angle;
          const end = angle + sweep - 1.5;
          angle += sweep;

          const outerStart = polarToCartesian(cx, cy, outer, start + 0.75);
          const outerEnd = polarToCartesian(cx, cy, outer, end);
          const innerStart = polarToCartesian(cx, cy, inner, end);
          const innerEnd = polarToCartesian(cx, cy, inner, start + 0.75);
          const large = sweep > 180 ? 1 : 0;

          const d = [
            `M ${outerStart.x} ${outerStart.y}`,
            `A ${outer} ${outer} 0 ${large} 1 ${outerEnd.x} ${outerEnd.y}`,
            `L ${innerStart.x} ${innerStart.y}`,
            `A ${inner} ${inner} 0 ${large} 0 ${innerEnd.x} ${innerEnd.y}`,
            'Z',
          ].join(' ');

          return <Path key={i} d={d} fill={seg.color} />;
        })}
        <Circle cx={cx} cy={cy} r={inner - 2} fill={colors.surface} />
      </Svg>

      <View style={styles.legend}>
        {SEGMENTS.map((seg, i) => (
          <View key={i} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: seg.color }]} />
            <Text style={styles.legendLabel}>{seg.label}</Text>
            <Text style={[styles.legendPct, { color: seg.color }]}>{seg.pct}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  legend: {
    flex: 1,
    gap: 6,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendLabel: {
    fontSize: 12,
    color: colors.muted,
    flex: 1,
  },
  legendPct: {
    fontSize: 12,
    fontWeight: '600',
  },
});
