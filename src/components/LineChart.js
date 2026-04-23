import React from 'react';
import { View } from 'react-native';
import Svg, { Polyline, Path, Line, Text as SvgText, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';

const W = 320;
const H = 140;
const PAD = { top: 16, right: 16, bottom: 28, left: 44 };

function normalize(data, min, max, height, padTop, padBottom) {
  return data.map(v => {
    if (max === min) return padTop;
    return padTop + ((max - v) / (max - min)) * (height - padTop - padBottom);
  });
}

export default function LineChart({ income, expenses, labels }) {
  const allVals = [...income, ...expenses].filter(v => v > 0);
  const min = Math.min(...allVals) * 0.9;
  const max = Math.max(...allVals) * 1.05;

  const n = income.filter(v => v > 0).length;
  const xStep = (W - PAD.left - PAD.right) / (n - 1);

  const incomeY = normalize(income.slice(0, n), min, max, H, PAD.top, PAD.bottom);
  const expenseY = normalize(expenses.slice(0, n), min, max, H, PAD.top, PAD.bottom);

  const incomePoints = income.slice(0, n).map((_, i) => `${PAD.left + i * xStep},${incomeY[i]}`).join(' ');
  const expensePoints = expenses.slice(0, n).map((_, i) => `${PAD.left + i * xStep},${expenseY[i]}`).join(' ');

  // Build fill path for income area
  const incomePathD =
    `M${PAD.left},${incomeY[0]} ` +
    income.slice(0, n).map((_, i) => `L${PAD.left + i * xStep},${incomeY[i]}`).join(' ') +
    ` L${PAD.left + (n - 1) * xStep},${H - PAD.bottom} L${PAD.left},${H - PAD.bottom} Z`;

  const gridYCount = 4;
  const gridYValues = Array.from({ length: gridYCount }, (_, i) => {
    const val = min + ((max - min) * (gridYCount - 1 - i)) / (gridYCount - 1);
    const y = PAD.top + (i / (gridYCount - 1)) * (H - PAD.top - PAD.bottom);
    return { val: Math.round(val / 1000) + 'k', y };
  });

  return (
    <View>
      <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs>
          <LinearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#5B8DEF" stopOpacity="0.18" />
            <Stop offset="1" stopColor="#5B8DEF" stopOpacity="0" />
          </LinearGradient>
        </Defs>

        {gridYValues.map(({ val, y }, i) => (
          <React.Fragment key={i}>
            <Line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#2A2F3D" strokeWidth="0.5" />
            <SvgText x={PAD.left - 6} y={y + 4} fontSize="9" fill="#4A5168" textAnchor="end">{val}</SvgText>
          </React.Fragment>
        ))}

        {labels.slice(0, n).map((label, i) => {
          if (i % 2 !== 0) return null;
          return (
            <SvgText key={i} x={PAD.left + i * xStep} y={H - 4} fontSize="9" fill="#4A5168" textAnchor="middle">{label}</SvgText>
          );
        })}

        <Path d={incomePathD} fill="url(#incomeGrad)" />
        <Polyline points={incomePoints} fill="none" stroke="#5B8DEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Polyline points={expensePoints} fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 2" />
      </Svg>
    </View>
  );
}
