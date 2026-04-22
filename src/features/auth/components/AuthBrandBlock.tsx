import { Image, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/src/theme";

interface AuthBrandBlockProps {
  title: string;
  subtitle: string;
}

export function AuthBrandBlock({ title, subtitle }: AuthBrandBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.logoWrap}>
        <Image source={require("../../../../assets/images/app-icon.png")} style={styles.logo} />
      </View>

      <Text style={styles.brandText}>
        Restro<Text style={styles.brandDim}>360</Text>
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  logoWrap: {
    width: 76,
    height: 76,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    tintColor: colors.primary,
  },
  brandText: {
    color: colors.white,
    fontSize: typography.h3,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  brandDim: {
    color: "rgba(255,255,255,0.65)",
  },
  title: {
    color: colors.white,
    fontSize: typography.h2,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: "rgba(255,255,255,0.78)",
    fontSize: typography.caption,
    textAlign: "center",
    maxWidth: 260,
    lineHeight: 18,
  },
});
