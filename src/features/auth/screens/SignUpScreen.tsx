import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { authIcons } from "@/src/constants/icons";
import { AuthHeroSection } from "@/src/features/auth/components";
import type { SignUpPayload } from "@/src/features/auth/types";
import { colors, shadows, spacing, typography } from "@/src/theme";

interface Props {
  onSignUp?: (data: SignUpPayload) => void;
  onGoSignIn?: () => void;
}

export default function SignUpScreen({ onSignUp, onGoSignIn }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = () => {
    onSignUp?.({ firstName, lastName, email, password });
  };

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={[colors.background, colors.primarySoft]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <AuthHeroSection
          title={"Create your free account."}
          subtitle={"Get started with your free restaurant workspace."}
        />

        <View style={s.body}>
          <View style={s.formHeader}>
            <Text style={s.formTitle}>Create Account</Text>
            <Text style={s.formSub}>Start your restaurant journey</Text>
          </View>

          <View style={s.nameRow}>
            <View style={[s.fieldWrap, { flex: 1 }]}>
              <Text style={s.fieldLabel}>First Name</Text>
              <View style={s.inputBox}>
                <Ionicons name={authIcons.person} size={16} color={colors.primary} />
                <TextInput
                  style={s.input}
                  placeholder="John"
                  placeholderTextColor={colors.textMuted}
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </View>
            </View>
            <View style={[s.fieldWrap, { flex: 1 }]}>
              <Text style={s.fieldLabel}>Last Name</Text>
              <View style={s.inputBox}>
                <Ionicons name={authIcons.person} size={16} color={colors.primary} />
                <TextInput
                  style={s.input}
                  placeholder="Doe"
                  placeholderTextColor={colors.textMuted}
                  value={lastName}
                  onChangeText={setLastName}
                />
              </View>
            </View>
          </View>

          <View style={s.fieldWrap}>
            <Text style={s.fieldLabel}>Email</Text>
            <View style={s.inputBox}>
              <Ionicons name={authIcons.email} size={16} color={colors.primary} />
              <TextInput
                style={s.input}
                placeholder="john@company.com"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={s.fieldWrap}>
            <Text style={s.fieldLabel}>Password</Text>
            <View style={s.inputBox}>
              <Ionicons name={authIcons.lock} size={16} color={colors.primary} />
              <TextInput
                style={[s.input, { flex: 1 }]}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
              />
              <TouchableOpacity onPress={() => setShowPass((prev) => !prev)}>
                <Ionicons
                  name={showPass ? authIcons.eyeOff : authIcons.eye}
                  size={16}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={s.fieldWrap}>
            <Text style={s.fieldLabel}>Confirm Password</Text>
            <View style={s.inputBox}>
              <Ionicons name={authIcons.check} size={16} color={colors.primary} />
              <TextInput
                style={[s.input, { flex: 1 }]}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirm}
              />
              <TouchableOpacity onPress={() => setShowConfirm((prev) => !prev)}>
                <Ionicons
                  name={showConfirm ? authIcons.eyeOff : authIcons.eye}
                  size={16}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.9} onPress={handleSubmit}>
            <LinearGradient
              colors={[colors.primaryDark, colors.primary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={s.ctaBtn}
            >
              <Text style={s.ctaBtnText}>Create Your Account</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={s.footer}>
            <Text style={s.footerText}>
              Already have an account?{" "}
              <Text style={s.footerLink} onPress={onGoSignIn}>
                Sign In
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, minHeight: "100%" },
  body: {
    flex: 1,
    marginTop: -10,
    paddingHorizontal: spacing.lg,
    paddingTop: 22,
    paddingBottom: 40,
    gap: 12,
  },
  formHeader: { marginBottom: 2 },
  formTitle: { fontSize: typography.h2, fontWeight: "900", color: colors.text, letterSpacing: -0.4 },
  formSub: { fontSize: typography.caption, color: colors.textMuted, marginTop: 3 },
  nameRow: { flexDirection: "row", gap: 10 },
  fieldWrap: { gap: 6 },
  fieldLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primary,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  inputBox: {
    height: 50,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.overlaySurface,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, fontSize: 14, color: colors.text },
  ctaBtn: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.button,
  },
  ctaBtnText: { fontSize: 15, fontWeight: "700", color: colors.white, letterSpacing: 0.2 },
  footer: { alignItems: "center", marginTop: 4 },
  footerText: { fontSize: typography.caption, color: colors.textMuted },
  footerLink: { color: colors.primary, fontWeight: "700" },
});
