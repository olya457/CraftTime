import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { colors, radius, spacing } from '../theme';

export function TitleBlock({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.titleWrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  active = false,
  style,
  textStyle,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  active?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' && styles.buttonPrimary,
        variant === 'secondary' && styles.buttonSecondary,
        variant === 'outline' && styles.buttonOutline,
        active && styles.buttonActive,
        pressed && styles.buttonPressed,
        style,
      ]}>
      <Text
        style={[
          styles.buttonText,
          variant === 'secondary' && styles.buttonTextMuted,
          variant === 'outline' && styles.buttonOutlineText,
          active && styles.buttonTextActive,
          textStyle,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function InfoChip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function HeroImage({ source }: { source: ImageSourcePropType }) {
  return <Image source={source} style={styles.heroImage} resizeMode="cover" />;
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  suffix,
  keyboardType = 'default',
  error,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  suffix?: string;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad';
  error?: boolean;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.inputWrap, error && styles.inputError]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          keyboardType={keyboardType}
          style={styles.input}
        />
        {suffix ? <Text style={styles.suffix}>{suffix}</Text> : null}
      </View>
    </View>
  );
}

export function SelectField({
  label,
  value,
  placeholder,
  onPress,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable onPress={onPress} style={styles.inputWrap}>
        <Text style={[styles.selectValue, !value && styles.selectPlaceholder]}>
          {value || placeholder || 'Select'}
        </Text>
        <Text style={styles.suffix}>▼</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  titleWrap: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 28 / 2,
  },
  button: {
    minHeight: 60,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonPrimary: {
    backgroundColor: colors.accent,
  },
  buttonSecondary: {
    backgroundColor: colors.cardMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: colors.warning,
    backgroundColor: 'transparent',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonActive: {
    borderWidth: 2,
    borderColor: '#FFD2E3',
    shadowColor: '#FF7CAB',
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  buttonText: {
    color: '#FFF8FB',
    fontSize: 17,
    fontWeight: '800',
  },
  buttonTextActive: {
    color: '#FFFFFF',
  },
  buttonTextMuted: {
    color: colors.textMuted,
  },
  buttonOutlineText: {
    color: colors.warning,
  },
  chip: {
    borderRadius: 10,
    backgroundColor: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipText: {
    color: '#FFF0F6',
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  heroImage: {
    width: '100%',
    height: 190,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  fieldWrap: {
    gap: spacing.xs,
  },
  fieldLabel: {
    color: colors.textMuted,
    fontSize: 14,
  },
  inputWrap: {
    minHeight: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#7A3912',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  inputError: {
    borderColor: colors.accentSoft,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    paddingVertical: 0,
  },
  selectValue: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
  },
  selectPlaceholder: {
    color: colors.textMuted,
  },
  suffix: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
