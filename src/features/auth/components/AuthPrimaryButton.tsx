import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { colors, radius, shadows, typography } from "@/src/theme";

interface AuthPrimaryButtonProps {
  label: string;
  onPress: () => void;
}

export function AuthPrimaryButton({ label, onPress }: AuthPrimaryButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <LinearGradient
        colors={[colors.primaryDark, colors.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.button}
      >
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.button,
  },
  label: {
    color: colors.white,
    fontSize: typography.body,
    fontWeight: "700",
  },
});
