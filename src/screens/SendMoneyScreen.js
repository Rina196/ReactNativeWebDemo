import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  Animated, ScrollView, Platform, StatusBar, FlatList,
} from 'react-native';
import { colors, spacing, radius } from '../theme';

const CONTACTS = [
  { id: '1', name: 'Priya Sharma', handle: '@priya.s', avatar: 'PS', color: '#5B8DEF', recent: true },
  { id: '2', name: 'Rahul Mehta', handle: '@rahul_m', avatar: 'RM', color: '#22C55E', recent: true },
  { id: '3', name: 'Anita Desai', handle: '@anita.d', avatar: 'AD', color: '#F59E0B', recent: true },
  { id: '4', name: 'Vikram Nair', handle: '@vikram', avatar: 'VN', color: '#7C3AED', recent: false },
  { id: '5', name: 'Neha Joshi', handle: '@neha_j', avatar: 'NJ', color: '#EF4444', recent: false },
  { id: '6', name: 'Suresh Patel', handle: '@suresh.p', avatar: 'SP', color: '#8B93A8', recent: false },
];

const QUICK_AMOUNTS = ['$10', '$25', '$50', '$100', '$250', '$500'];

const STEPS = ['Recipient', 'Amount', 'Review', 'Done'];

export default function SendMoneyScreen({ navigation }) {
  const [step, setStep] = useState(0);
  const [recipient, setRecipient] = useState(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [search, setSearch] = useState('');
  const [sending, setSending] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (step / (STEPS.length - 1)) * 100,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [step]);

  const goNext = () => {
    Animated.sequence([
      Animated.timing(slideAnim, { toValue: -20, duration: 150, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
    setStep(s => s + 1);
  };

  const goBack = () => {
    if (step === 0) { navigation?.goBack(); return; }
    setStep(s => s - 1);
  };

  const handleSend = () => {
    setSending(true);
    setTimeout(() => { setSending(false); goNext(); }, 1500);
  };

  const filteredContacts = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.handle.toLowerCase().includes(search.toLowerCase())
  );

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Step Progress */}
      <View style={styles.progressWrap}>
        <View style={styles.progressBg}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <View style={styles.stepsRow}>
          {STEPS.map((s, i) => (
            <View key={i} style={styles.stepItem}>
              <View style={[
                styles.stepDot,
                i <= step && styles.stepDotActive,
                i < step && styles.stepDotDone,
              ]}>
                {i < step ? (
                  <Text style={styles.stepDotCheck}>✓</Text>
                ) : (
                  <Text style={[styles.stepDotNum, i === step && { color: '#fff' }]}>{i + 1}</Text>
                )}
              </View>
              <Text style={[styles.stepLabel, i === step && styles.stepLabelActive]}>{s}</Text>
            </View>
          ))}
        </View>
      </View>

      <Animated.View style={[styles.body, { opacity: slideAnim.interpolate({ inputRange: [-20, 0], outputRange: [0.6, 1] }) }]}>
        {step === 0 && (
          <StepRecipient
            contacts={filteredContacts}
            recipient={recipient}
            setRecipient={setRecipient}
            search={search}
            setSearch={setSearch}
            onNext={goNext}
          />
        )}
        {step === 1 && (
          <StepAmount
            recipient={recipient}
            amount={amount}
            setAmount={setAmount}
            note={note}
            setNote={setNote}
            onNext={goNext}
          />
        )}
        {step === 2 && (
          <StepReview
            recipient={recipient}
            amount={amount}
            note={note}
            onSend={handleSend}
            sending={sending}
          />
        )}
        {step === 3 && (
          <StepDone recipient={recipient} amount={amount} onDone={() => navigation?.goBack()} />
        )}
      </Animated.View>
    </View>
  );
}

function StepRecipient({ contacts, recipient, setRecipient, search, setSearch, onNext }) {
  const recents = contacts.filter(c => c.recent);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.stepContent} showsVerticalScrollIndicator={false}>
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search name or @handle..."
          placeholderTextColor={colors.dimmed}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {!search && (
        <>
          <Text style={styles.sectionLabel}>Recent</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentScroll}>
            {recents.map(c => (
              <TouchableOpacity
                key={c.id}
                style={[styles.recentItem, recipient?.id === c.id && styles.recentItemActive]}
                onPress={() => setRecipient(c)}
              >
                <View style={[styles.contactAvatar, { backgroundColor: c.color + '22' }]}>
                  <Text style={[styles.contactAvatarText, { color: c.color }]}>{c.avatar}</Text>
                </View>
                <Text style={styles.recentName}>{c.name.split(' ')[0]}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </>
      )}

      <Text style={styles.sectionLabel}>All Contacts</Text>
      {contacts.map(c => (
        <TouchableOpacity
          key={c.id}
          style={[styles.contactRow, recipient?.id === c.id && styles.contactRowActive]}
          onPress={() => setRecipient(c)}
        >
          <View style={[styles.contactAvatar, { backgroundColor: c.color + '22' }]}>
            <Text style={[styles.contactAvatarText, { color: c.color }]}>{c.avatar}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.contactName}>{c.name}</Text>
            <Text style={styles.contactHandle}>{c.handle}</Text>
          </View>
          {recipient?.id === c.id && (
            <View style={styles.selectedCheck}>
              <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[styles.nextBtn, !recipient && styles.nextBtnDisabled]}
        onPress={onNext}
        disabled={!recipient}
      >
        <Text style={styles.nextBtnText}>Continue →</Text>
      </TouchableOpacity>
      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

function StepAmount({ recipient, amount, setAmount, note, setNote, onNext }) {
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.stepContent} keyboardShouldPersistTaps="handled">
      {/* Recipient chip */}
      <View style={styles.recipientChip}>
        <View style={[styles.chipAvatar, { backgroundColor: recipient.color + '22' }]}>
          <Text style={[styles.chipAvatarText, { color: recipient.color }]}>{recipient.avatar}</Text>
        </View>
        <Text style={styles.chipName}>To: {recipient.name}</Text>
      </View>

      {/* Big amount input */}
      <View style={styles.amountWrap}>
        <Text style={styles.currencySign}>$</Text>
        <TextInput
          style={styles.amountInput}
          value={amount}
          onChangeText={t => setAmount(t.replace(/[^0-9.]/g, ''))}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor={colors.border}
          maxLength={8}
          autoFocus
        />
      </View>

      {/* Balance hint */}
      <Text style={styles.balanceHint}>Available: <Text style={{ color: colors.text }}>$84,291</Text></Text>

      {/* Quick amounts */}
      <View style={styles.quickAmounts}>
        {QUICK_AMOUNTS.map(q => (
          <TouchableOpacity
            key={q}
            style={[styles.quickChip, amount === q.replace('$', '') && styles.quickChipActive]}
            onPress={() => setAmount(q.replace('$', ''))}
          >
            <Text style={[styles.quickChipText, amount === q.replace('$', '') && styles.quickChipTextActive]}>{q}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Note */}
      <View style={styles.noteWrap}>
        <Text style={styles.noteLabel}>Note (optional)</Text>
        <TextInput
          style={styles.noteInput}
          placeholder="What's it for?"
          placeholderTextColor={colors.dimmed}
          value={note}
          onChangeText={setNote}
          maxLength={60}
        />
      </View>

      <TouchableOpacity
        style={[styles.nextBtn, (!amount || parseFloat(amount) <= 0) && styles.nextBtnDisabled]}
        onPress={onNext}
        disabled={!amount || parseFloat(amount) <= 0}
      >
        <Text style={styles.nextBtnText}>Review →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function StepReview({ recipient, amount, note, onSend, sending }) {
  const fee = (parseFloat(amount) * 0.001).toFixed(2);
  const total = (parseFloat(amount) + parseFloat(fee)).toFixed(2);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.stepContent}>
      <View style={styles.reviewCard}>
        <View style={styles.reviewAvatar}>
          <View style={[styles.bigAvatar, { backgroundColor: recipient.color + '22' }]}>
            <Text style={[styles.bigAvatarText, { color: recipient.color }]}>{recipient.avatar}</Text>
          </View>
          <Text style={styles.reviewName}>{recipient.name}</Text>
          <Text style={styles.reviewHandle}>{recipient.handle}</Text>
        </View>

        <View style={styles.reviewDivider} />

        {[
          { label: 'Amount', value: `$${parseFloat(amount).toLocaleString()}`, bold: true },
          { label: 'Fee (0.1%)', value: `$${fee}` },
          { label: 'Note', value: note || '—' },
          { label: 'Total Deducted', value: `$${parseFloat(total).toLocaleString()}`, bold: true, accent: true },
        ].map((row, i) => (
          <View key={i} style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>{row.label}</Text>
            <Text style={[
              styles.reviewValue,
              row.bold && { fontWeight: '700', color: colors.text },
              row.accent && { color: colors.accent },
            ]}>{row.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.securityNote}>
        <Text style={styles.securityIcon}>🔒</Text>
        <Text style={styles.securityText}>This transfer is encrypted and protected by bank-grade security.</Text>
      </View>

      <TouchableOpacity
        style={[styles.nextBtn, styles.sendBtn, sending && { opacity: 0.7 }]}
        onPress={onSend}
        disabled={sending}
      >
        <Text style={styles.nextBtnText}>{sending ? 'Processing...' : `Send $${parseFloat(amount).toLocaleString()} ↗`}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function StepDone({ recipient, amount, onDone }) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, friction: 4, tension: 60, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={styles.doneWrap}>
      <Animated.View style={[styles.doneCheck, { transform: [{ scale }] }]}>
        <Text style={styles.doneCheckText}>✓</Text>
      </Animated.View>
      <Text style={styles.doneTitle}>Sent!</Text>
      <Text style={styles.doneSub}>
        <Text style={{ color: colors.text, fontWeight: '600' }}>${parseFloat(amount).toLocaleString()}</Text>
        {' '}has been sent to{'\n'}
        <Text style={{ color: colors.text, fontWeight: '600' }}>{recipient.name}</Text>
      </Text>
      <Text style={styles.doneRef}>Ref: TXN{Math.random().toString(36).substring(2, 10).toUpperCase()}</Text>

      <TouchableOpacity style={[styles.nextBtn, { marginTop: 40 }]} onPress={onDone}>
        <Text style={styles.nextBtnText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: Platform.OS === 'android' ? 44 : 54,
    paddingBottom: spacing.md,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  backBtnText: { fontSize: 24, color: colors.text, marginTop: -2 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.text },
  progressWrap: { paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
  progressBg: {
    height: 4, backgroundColor: colors.surface2, borderRadius: 2,
    overflow: 'hidden', marginBottom: spacing.md,
  },
  progressFill: { height: '100%', backgroundColor: colors.accent, borderRadius: 2 },
  stepsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  stepItem: { alignItems: 'center', gap: 4 },
  stepDot: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  stepDotActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  stepDotDone: { backgroundColor: colors.green, borderColor: colors.green },
  stepDotNum: { fontSize: 11, fontWeight: '700', color: colors.dimmed },
  stepDotCheck: { fontSize: 12, fontWeight: '700', color: '#fff' },
  stepLabel: { fontSize: 10, color: colors.dimmed, fontWeight: '500' },
  stepLabelActive: { color: colors.accent },
  body: { flex: 1 },
  stepContent: { paddingHorizontal: spacing.xl, paddingBottom: 60, gap: spacing.md },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: 12, height: 44, gap: 8,
  },
  searchIcon: { fontSize: 15 },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
  sectionLabel: { fontSize: 11, fontWeight: '600', color: colors.dimmed, letterSpacing: 0.6, textTransform: 'uppercase' },
  recentScroll: { marginHorizontal: -spacing.xl, paddingHorizontal: spacing.xl },
  recentItem: {
    alignItems: 'center', gap: 6, paddingRight: 16,
    opacity: 1,
  },
  recentItemActive: { opacity: 1 },
  contactAvatar: {
    width: 48, height: 48, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  contactAvatarText: { fontSize: 15, fontWeight: '700' },
  recentName: { fontSize: 11.5, color: colors.muted, fontWeight: '500' },
  contactRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md,
  },
  contactRowActive: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  contactName: { fontSize: 14, fontWeight: '500', color: colors.text },
  contactHandle: { fontSize: 12, color: colors.dimmed, marginTop: 1 },
  selectedCheck: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center',
  },
  nextBtn: {
    backgroundColor: colors.accent, borderRadius: radius.md,
    paddingVertical: 15, alignItems: 'center', marginTop: spacing.sm,
  },
  nextBtnDisabled: { opacity: 0.35 },
  nextBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },
  sendBtn: { backgroundColor: colors.green },
  recipientChip: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.surface, borderRadius: radius.full,
    borderWidth: 1, borderColor: colors.border,
    paddingVertical: 8, paddingHorizontal: 14,
    alignSelf: 'center',
  },
  chipAvatar: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  chipAvatarText: { fontSize: 11, fontWeight: '700' },
  chipName: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  amountWrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: spacing.md },
  currencySign: { fontSize: 36, fontWeight: '300', color: colors.muted, marginTop: 8 },
  amountInput: {
    fontSize: 64, fontWeight: '700', color: colors.text,
    fontFamily: 'Courier New', letterSpacing: -2, minWidth: 80,
    textAlign: 'center',
  },
  balanceHint: { textAlign: 'center', fontSize: 12.5, color: colors.dimmed },
  quickAmounts: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  quickChip: {
    paddingHorizontal: 18, paddingVertical: 9,
    borderRadius: radius.full, borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  quickChipActive: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  quickChipText: { fontSize: 13.5, color: colors.muted, fontWeight: '600' },
  quickChipTextActive: { color: colors.accent },
  noteWrap: { gap: 6 },
  noteLabel: { fontSize: 12, fontWeight: '600', color: colors.muted, letterSpacing: 0.3 },
  noteInput: {
    backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14, color: colors.text,
  },
  reviewCard: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    borderWidth: 1, borderColor: colors.border, padding: spacing.xl,
  },
  reviewAvatar: { alignItems: 'center', marginBottom: spacing.lg },
  bigAvatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  bigAvatarText: { fontSize: 22, fontWeight: '700' },
  reviewName: { fontSize: 17, fontWeight: '700', color: colors.text },
  reviewHandle: { fontSize: 13, color: colors.dimmed, marginTop: 2 },
  reviewDivider: { height: 1, backgroundColor: colors.border, marginBottom: spacing.md },
  reviewRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  reviewLabel: { fontSize: 13.5, color: colors.muted },
  reviewValue: { fontSize: 13.5, color: colors.muted, fontFamily: 'Courier New' },
  securityNote: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.surface2, borderRadius: radius.md, padding: spacing.md,
  },
  securityIcon: { fontSize: 18 },
  securityText: { flex: 1, fontSize: 12, color: colors.dimmed, lineHeight: 18 },
  doneWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  doneCheck: {
    width: 90, height: 90, borderRadius: 45, backgroundColor: colors.greenSoft,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl,
    borderWidth: 2, borderColor: colors.green,
  },
  doneCheckText: { fontSize: 38, color: colors.green },
  doneTitle: { fontSize: 32, fontWeight: '800', color: colors.text, letterSpacing: -0.8 },
  doneSub: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: 8, lineHeight: 24 },
  doneRef: { fontSize: 12, color: colors.dimmed, marginTop: spacing.md, fontFamily: 'Courier New' },
});
