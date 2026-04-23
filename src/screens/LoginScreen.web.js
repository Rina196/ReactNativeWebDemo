import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  Animated, ScrollView, Dimensions,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { colors, spacing, radius } from '../theme';

/**
 * Web-optimized LoginScreen component
 * Automatically used on web platform instead of LoginScreen.js
 * Features:
 * - Desktop-first responsive layout
 * - Web-specific cursor and hover states
 * - Better keyboard navigation support
 * - No mobile-specific platform checks
 */
export default function LoginScreen({ navigation }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [windowWidth, setWindowWidth] = useState(Dimensions.get('window').width);

  console.log("Login screen for the web");
  

  const logoAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setWindowWidth(window.width);
    });
    return () => subscription?.remove();
  }, []);

  // Animation sequence optimized for web
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoAnim, { toValue: 1, duration: 600, useNativeDriver: false }),
        Animated.spring(logoScale, { toValue: 1, friction: 5, tension: 60, useNativeDriver: false }),
      ]),
      Animated.timing(formAnim, { toValue: 1, duration: 400, useNativeDriver: false }),
    ]).start();
  }, []);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation?.navigate('Main');
    }, 1200);
  };

  // Always use desktop layout on web
  const isDesktop = windowWidth > 768;

  return (
    <View style={styles.root}>
      {isDesktop ? (
        <View style={styles.desktopContainer}>
          {/* Left side - Hero Section */}
          <Animated.View style={[styles.heroSection, { opacity: logoAnim, transform: [{ scale: logoScale }] }]}>
            <View style={styles.logoWrap}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoLetter}>F</Text>
              </View>
              <View style={styles.logoPulse} />
            </View>
            <Text style={styles.logoName}>FinFlow</Text>
            <Text style={styles.logoTagline}>Smart money. Simple life.</Text>

            {/* Stats section */}
            <Animated.View style={[styles.statsStripVertical, { opacity: logoAnim }]}>
              {[
                { val: '$2.4B+', label: 'Managed' },
                { val: '1.2M+', label: 'Users' },
                { val: '4.9★', label: 'Rating' },
              ].map((s, i) => (
                <View key={i} style={styles.statsItemVertical}>
                  <Text style={styles.stripVal}>{s.val}</Text>
                  <Text style={styles.stripLabel}>{s.label}</Text>
                </View>
              ))}
            </Animated.View>
          </Animated.View>

          {/* Right side - Form Card */}
          <ScrollView
            contentContainerStyle={styles.formSection}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={[styles.formCard, { opacity: formAnim }]}>
              <LoginForm
                mode={mode}
                setMode={setMode}
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                showPass={showPass}
                setShowPass={setShowPass}
                loading={loading}
                onSubmit={handleLogin}
              />
            </Animated.View>
          </ScrollView>
        </View>
      ) : (
        /* Tablet/Mobile responsive layout */
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.hero, { opacity: logoAnim, transform: [{ scale: logoScale }] }]}>
            <View style={styles.logoWrap}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoLetter}>F</Text>
              </View>
              <View style={styles.logoPulse} />
            </View>
            <Text style={styles.logoName}>FinFlow</Text>
            <Text style={styles.logoTagline}>Smart money. Simple life.</Text>
          </Animated.View>

          <Animated.View style={[styles.statsStrip, { opacity: logoAnim }]}>
            {[
              { val: '$2.4B+', label: 'Managed' },
              { val: '1.2M+', label: 'Users' },
              { val: '4.9★', label: 'Rating' },
            ].map((s, i) => (
              <View key={i} style={[styles.stripItem, i < 2 && styles.stripBorder]}>
                <Text style={styles.stripVal}>{s.val}</Text>
                <Text style={styles.stripLabel}>{s.label}</Text>
              </View>
            ))}
          </Animated.View>

          <Animated.View style={[styles.formCard, { opacity: formAnim }]}>
            <LoginForm
              mode={mode}
              setMode={setMode}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              showPass={showPass}
              setShowPass={setShowPass}
              loading={loading}
              onSubmit={handleLogin}
            />
          </Animated.View>
        </ScrollView>
      )}
    </View>
  );
}

/**
 * Reusable login form component
 * Shared between desktop and mobile layouts
 */
function LoginForm({
  mode,
  setMode,
  email,
  setEmail,
  password,
  setPassword,
  showPass,
  setShowPass,
  loading,
  onSubmit,
}) {
  return (
    <>
      {/* Mode Toggle */}
      <View style={styles.modeToggle}>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'login' && styles.modeBtnActive]}
          onPress={() => setMode('login')}
          accessibilityRole="tab"
          accessibilityLabel="Log In tab"
          accessibilityState={{ selected: mode === 'login' }}
        >
          <Text style={[styles.modeBtnText, mode === 'login' && styles.modeBtnTextActive]}>Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'signup' && styles.modeBtnActive]}
          onPress={() => setMode('signup')}
          accessibilityRole="tab"
          accessibilityLabel="Sign Up tab"
          accessibilityState={{ selected: mode === 'signup' }}
        >
          <Text style={[styles.modeBtnText, mode === 'signup' && styles.modeBtnTextActive]}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      {/* Form Fields */}
      {mode === 'signup' && (
        <InputField
          label="Full Name"
          placeholder="Arjun Kumar"
          icon="user"
          autoComplete="name"
        />
      )}

      <InputField
        label="Email Address"
        placeholder="you@example.com"
        icon="envelope"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoComplete="email"
      />

      <InputField
        label="Password"
        placeholder="••••••••"
        icon="lock"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPass}
        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        rightAction={
          <TouchableOpacity
            onPress={() => setShowPass(!showPass)}
            accessibilityRole="button"
            accessibilityLabel={showPass ? 'Hide password' : 'Show password'}
          >
            <Text style={styles.showPassText}>{showPass ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        }
      />

      {mode === 'login' && (
        <TouchableOpacity style={styles.forgotWrap} accessibilityRole="link">
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      )}

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitBtn, loading && styles.submitBtnLoading]}
        onPress={onSubmit}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={mode === 'login' ? 'Log In' : 'Create Account'}
        disabled={loading}
      >
        <Text style={styles.submitBtnText}>
          {loading ? 'Authenticating...' : (mode === 'login' ? 'Log In →' : 'Create Account →')}
        </Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social Login Buttons */}
      <View style={styles.socialRow}>
        {[
          { label: 'Apple', icon: 'apple' },
          { label: 'Google', icon: 'google' },
          { label: 'Facebook', icon: 'facebook' },
        ].map((provider, i) => (
          <TouchableOpacity
            key={i}
            style={styles.socialBtn}
            accessibilityRole="button"
            accessibilityLabel={`Continue with ${provider.label}`}
          >
            <FontAwesome name={provider.icon} size={16} color={colors.muted} style={styles.socialIcon} />
            <Text style={styles.socialBtnText}>{provider.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        By continuing, you agree to our{' '}
        <Text style={{ color: colors.accent }}>Terms</Text> &{' '}
        <Text style={{ color: colors.accent }}>Privacy Policy</Text>
      </Text>
    </>
  );
}

/**
 * Input field component with web-optimized styling
 */
function InputField({
  label,
  placeholder,
  icon,
  value,
  onChangeText,
  keyboardType,
  secureTextEntry,
  autoComplete,
  rightAction,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={inputStyles.wrap}>
      <Text style={inputStyles.label}>{label}</Text>
      <View style={[inputStyles.row, focused && inputStyles.rowFocused]}>
        <FontAwesome name={icon} size={18} color={colors.muted} />
        <TextInput
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.dimmed}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType || 'default'}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          autoComplete={autoComplete || 'off'}
          autoCorrect={false}
          data-lpignore="true"
          data-1p-ignore
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={label}
        />
        {rightAction}
      </View>
    </View>
  );
}

// Web-optimized input styles
const inputStyles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.muted,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface2,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 0,
    height: 48,
    gap: 8,
    overflow: 'hidden',
    transition: 'border-color 0.2s ease',
  },
  rowFocused: {
    borderColor: colors.accent,
    boxShadow: `0 0 0 3px ${colors.accentSoft}`,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    color: colors.text,
    height: '100%',
    outlineStyle: 'none',
  },
});

// Web-optimized styles
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  // Desktop layout
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
    maxWidth: 1600,
    alignSelf: 'center',
    width: '100%',
    minHeight: '100vh',
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 80,
    paddingVertical: 40,
  },
  formSection: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 80,
    paddingVertical: 40,
  },

  // Tablet/Mobile responsive scroll
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 64,
    paddingBottom: 32,
    gap: spacing.xl,
  },

  // Hero section
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  logoWrap: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
  },
  logoPulse: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 26,
    backgroundColor: colors.accentSoft,
    zIndex: 1,
  },
  logoLetter: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
  },
  logoName: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -1,
  },
  logoTagline: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 4,
  },

  // Stats
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statsStripVertical: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  statsItemVertical: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  stripItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  stripBorder: {
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  stripVal: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'Courier New',
  },
  stripLabel: {
    fontSize: 10.5,
    color: colors.dimmed,
    marginTop: 2,
  },

  // Form card
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    maxWidth: 480,
  },

  // Mode toggle
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.surface2,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.xl,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: radius.sm,
    transition: 'background-color 0.2s ease',
    cursor: 'pointer',
  },
  modeBtnActive: {
    backgroundColor: colors.accent,
  },
  modeBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.muted,
  },
  modeBtnTextActive: {
    color: '#fff',
  },

  // Form fields
  forgotWrap: {
    alignItems: 'flex-end',
    marginTop: -6,
    marginBottom: spacing.lg,
  },
  forgotText: {
    fontSize: 12.5,
    color: colors.accent,
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  // Submit button
  submitBtn: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.sm,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.2s ease',
  },
  submitBtnLoading: {
    opacity: 0.7,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.2,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 12,
    color: colors.dimmed,
  },

  // Social buttons
  socialRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, border-color 0.2s ease',
  },
  socialIcon: {
    marginRight: 4,
  },
  socialBtnText: {
    fontSize: 11.5,
    color: colors.muted,
    fontWeight: '500',
  },
  showPassText: {
    fontSize: 12.5,
    color: colors.accent,
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  // Footer
  footer: {
    textAlign: 'center',
    fontSize: 11.5,
    color: colors.dimmed,
    lineHeight: 18,
    marginTop: spacing.md,
  },
});
