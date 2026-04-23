import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Platform, StatusBar,
} from 'react-native';
import Svg, { Polyline, Path, Line, Defs, LinearGradient, Stop, Circle, Text as SvgText } from 'react-native-svg';
import { colors, spacing, radius } from '../theme';

const RANGES = ['1D', '1W', '1M', '3M', '1Y', 'All'];

// Simulated price data for each range
const PRICE_DATA = {
  '1D': [488, 491, 487, 494, 492, 496, 493, 498, 495, 499, 497, 502, 498, 495, 496, 499, 497, 500, 498, 495],
  '1W': [460, 465, 471, 468, 474, 472, 478, 476, 482, 479, 485, 481, 488, 484, 491, 487, 495, 492, 498, 495],
  '1M': [420, 428, 435, 431, 440, 445, 438, 450, 455, 448, 460, 457, 465, 470, 463, 474, 480, 476, 488, 495],
  '3M': [360, 372, 385, 378, 395, 408, 400, 415, 422, 416, 430, 438, 445, 440, 455, 462, 470, 476, 488, 495],
  '1Y': [210, 230, 245, 260, 255, 275, 280, 270, 295, 305, 315, 308, 330, 345, 360, 380, 400, 430, 460, 495],
  'All': [50, 75, 95, 120, 100, 145, 170, 160, 195, 220, 240, 210, 265, 290, 310, 350, 390, 430, 460, 495],
};

const W = 340, H = 160;
const PAD = { top: 16, right: 16, bottom: 20, left: 12 };

function Sparkline({ data, color }) {
  const min = Math.min(...data) * 0.99;
  const max = Math.max(...data) * 1.01;
  const n = data.length;
  const xStep = (W - PAD.left - PAD.right) / (n - 1);

  const toY = v => PAD.top + ((max - v) / (max - min)) * (H - PAD.top - PAD.bottom);
  const toX = i => PAD.left + i * xStep;

  const points = data.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
  const fillPath = `M${toX(0)},${toY(data[0])} ` +
    data.map((v, i) => `L${toX(i)},${toY(v)}`).join(' ') +
    ` L${toX(n - 1)},${H - PAD.bottom} L${toX(0)},${H - PAD.bottom} Z`;

  const lastX = toX(n - 1);
  const lastY = toY(data[n - 1]);

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs>
        <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.2" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Path d={fillPath} fill="url(#grad)" />
      <Polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Line x1={lastX} y1={PAD.top} x2={lastX} y2={H - PAD.bottom} stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      <Circle cx={lastX} cy={lastY} r="4" fill={color} />
      <Circle cx={lastX} cy={lastY} r="8" fill={color} opacity="0.2" />
    </Svg>
  );
}

export default function StockDetailScreen({ navigation, route }) {
  // Defaulting to NVDA since we're not passing real route params in this demo
  const stock = route?.params?.stock || {
    name: 'NVIDIA', ticker: 'NVDA', shares: 8,
    price: '$495.40', change: '+4.7%', up: true, value: '$3,963', color: '#22C55E',
  };

  const [range, setRange] = useState('1M');
  const data = PRICE_DATA[range];
  const currentPrice = data[data.length - 1];
  const startPrice = data[0];
  const pctChange = (((currentPrice - startPrice) / startPrice) * 100).toFixed(2);
  const isUp = currentPrice >= startPrice;
  const chartColor = isUp ? colors.green : colors.red;

  const priceAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(priceAnim, { toValue: 1, friction: 6, useNativeDriver: true }).start();
  }, [range]);

  const NEWS = [
    { id: '1', headline: 'NVIDIA Reports Record AI Chip Demand Amid Data Center Boom', source: 'Bloomberg', time: '2h ago' },
    { id: '2', headline: 'Analysts Raise NVDA Price Target to $600 on Strong Guidance', source: 'Reuters', time: '5h ago' },
    { id: '3', headline: 'Jensen Huang: "We are at an inflection point in computing"', source: 'CNBC', time: '1d ago' },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={[styles.tickerBadge, { backgroundColor: stock.color + '18' }]}>
            <Text style={[styles.tickerText, { color: stock.color }]}>{stock.ticker}</Text>
          </View>
          <Text style={styles.headerName}>{stock.name}</Text>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreBtnText}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Price Hero */}
        <View style={styles.priceSection}>
          <Animated.Text style={[styles.priceValue, { transform: [{ scale: priceAnim }] }]}>
            ${currentPrice.toLocaleString()}
          </Animated.Text>
          <View style={styles.priceChangeRow}>
            <View style={[styles.changeBadge, { backgroundColor: isUp ? colors.greenSoft : colors.redSoft }]}>
              <Text style={[styles.changeText, { color: isUp ? colors.green : colors.red }]}>
                {isUp ? '▲' : '▼'} {Math.abs(pctChange)}% ({range})
              </Text>
            </View>
            <Text style={styles.priceDate}>Apr 21, 2025 · NASDAQ</Text>
          </View>
        </View>

        {/* Chart */}
        <View style={styles.chartWrap}>
          <Sparkline data={data} color={chartColor} />
        </View>

        {/* Range Selector */}
        <View style={styles.rangeRow}>
          {RANGES.map(r => (
            <TouchableOpacity
              key={r}
              style={[styles.rangeBtn, range === r && { backgroundColor: chartColor + '18', borderColor: chartColor }]}
              onPress={() => { setRange(r); priceAnim.setValue(0.8); }}
            >
              <Text style={[styles.rangeBtnText, range === r && { color: chartColor, fontWeight: '700' }]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Your Position */}
        <View style={styles.positionCard}>
          <Text style={styles.sectionTitle}>Your Position</Text>
          <View style={styles.positionGrid}>
            {[
              { label: 'Shares', value: stock.shares },
              { label: 'Avg. Cost', value: '$412.30' },
              { label: 'Market Value', value: stock.value },
              { label: 'Total Gain', value: '+$664', color: colors.green },
              { label: 'Return', value: '+20.1%', color: colors.green },
              { label: 'Day Gain', value: `+$186`, color: colors.green },
            ].map((item, i) => (
              <View key={i} style={styles.positionItem}>
                <Text style={styles.posLabel}>{item.label}</Text>
                <Text style={[styles.posValue, item.color && { color: item.color }]}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Key Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>Key Stats</Text>
          {[
            { label: 'Open', value: '$488.20' },
            { label: 'High', value: '$502.10' },
            { label: 'Low', value: '$485.70' },
            { label: 'Volume', value: '42.3M' },
            { label: 'Mkt Cap', value: '$1.22T' },
            { label: 'P/E Ratio', value: '62.4x' },
            { label: '52W High', value: '$521.70' },
            { label: '52W Low', value: '$180.30' },
          ].map((s, i) => (
            <View key={i} style={[styles.statRow, i < 7 && styles.statRowBorder]}>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
            </View>
          ))}
        </View>

        {/* News */}
        <View>
          <Text style={[styles.sectionTitle, { marginBottom: spacing.sm }]}>Latest News</Text>
          {NEWS.map(n => (
            <TouchableOpacity key={n.id} style={styles.newsItem}>
              <View style={styles.newsBody}>
                <Text style={styles.newsSource}>{n.source} · {n.time}</Text>
                <Text style={styles.newsHeadline}>{n.headline}</Text>
              </View>
              <Text style={styles.newsArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Buy/Sell bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={[styles.actionBtn, styles.sellBtn]}>
          <Text style={styles.sellBtnText}>Sell</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.buyBtn]}>
          <Text style={styles.buyBtnText}>Buy {stock.ticker}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.md, gap: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  backBtnText: { fontSize: 24, color: colors.text, marginTop: -2 },
  headerCenter: { flex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 },
  tickerBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  tickerText: { fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
  headerName: { fontSize: 15, fontWeight: '600', color: colors.text },
  moreBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  moreBtnText: { fontSize: 16, color: colors.muted },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, gap: spacing.md },
  priceSection: { gap: 6 },
  priceValue: { fontSize: 42, fontWeight: '800', color: colors.text, letterSpacing: -1.5, fontFamily: 'Courier New' },
  priceChangeRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  changeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  changeText: { fontSize: 12.5, fontWeight: '700' },
  priceDate: { fontSize: 11.5, color: colors.dimmed },
  chartWrap: { marginHorizontal: -spacing.xl },
  rangeRow: {
    flexDirection: 'row', gap: 6, justifyContent: 'center',
    marginTop: -spacing.sm,
  },
  rangeBtn: {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: radius.full, borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  rangeBtnText: { fontSize: 12.5, color: colors.muted, fontWeight: '500' },
  positionCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.lg,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  positionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 0 },
  positionItem: {
    width: '33.3%', paddingVertical: spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  posLabel: { fontSize: 11, color: colors.dimmed, marginBottom: 3 },
  posValue: { fontSize: 14, fontWeight: '700', color: colors.text, fontFamily: 'Courier New' },
  statsCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.lg,
  },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9 },
  statRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  statLabel: { fontSize: 13.5, color: colors.muted },
  statValue: { fontSize: 13.5, fontWeight: '600', color: colors.text, fontFamily: 'Courier New' },
  newsItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm, gap: 10,
  },
  newsBody: { flex: 1 },
  newsSource: { fontSize: 10.5, color: colors.dimmed, marginBottom: 4 },
  newsHeadline: { fontSize: 13.5, fontWeight: '500', color: colors.text, lineHeight: 20 },
  newsArrow: { fontSize: 20, color: colors.dimmed },
  actionBar: {
    flexDirection: 'row', gap: spacing.sm,
    paddingHorizontal: spacing.xl, paddingVertical: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 28 : spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  actionBtn: { flex: 1, paddingVertical: 14, borderRadius: radius.md, alignItems: 'center' },
  sellBtn: { backgroundColor: colors.redSoft, borderWidth: 1, borderColor: colors.red },
  buyBtn: { backgroundColor: colors.green },
  sellBtnText: { fontSize: 15, fontWeight: '700', color: colors.red },
  buyBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },
});
