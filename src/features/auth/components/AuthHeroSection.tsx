import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, View } from "react-native";

import { images } from "@/src/constants/images";
import { colors, spacing } from "@/src/theme";
import { AuthGridOverlay } from "./AuthGridOverlay";

interface AuthHeroSectionProps {
  title: string;
  subtitle: string;
}

export function AuthHeroSection({ title, subtitle }: AuthHeroSectionProps) {
  return (
    <View style={s.hero}>
      <LinearGradient
        colors={[colors.primaryDark, colors.primary]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <AuthGridOverlay lineColor={colors.overlayGrid} horizontalLines={8} verticalLines={10} />

      <View style={[s.heroCirc, s.hc1]} />
      <View style={[s.heroCirc, s.hc2]} />
      <View style={s.heroGlow} />

      <View style={s.logoRow}>
        <View style={s.logoIconBox}>
          <Image source={images.appIcon} style={s.logoImage} />
        </View>
        <Text style={s.logoName}>
          Restro<Text style={s.logoDim}>360</Text>
        </Text>
      </View>

      <View style={s.badge}>
        <Text style={s.badgeText}>The Restaurant Standard</Text>
      </View>

      <Text style={s.heroTitle}>{title}</Text>
      <Text style={s.heroSub}>{subtitle}</Text>

      <View style={s.heroCurve}>
        <LinearGradient
          colors={[colors.background, colors.primaryTint]}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  hero: {
    minHeight: 340,
    justifyContent: "flex-start",
    paddingTop: 54,
    paddingBottom: 34,
    paddingHorizontal: spacing.lg,
    overflow: "hidden",
    position: "relative",
  },
  heroGlow: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    top: -90,
    right: -70,
    backgroundColor: colors.overlayGlow,
  },
  heroCirc: {
    position: "absolute",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.overlayRing,
  },
  hc1: { width: 124, height: 124, bottom: -26, left: -16 },
  hc2: { width: 80, height: 80, bottom: 30, left: 44 },
  heroCurve: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 26,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 18 },
  logoIconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.overlaySurfaceStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 34,
    height: 34,
    tintColor: colors.primary,
    borderRadius: 8,
  },
  logoName: { fontSize: 22, fontWeight: "800", color: colors.white, letterSpacing: -0.5 },
  logoDim: { color: colors.textInverseSoft },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: colors.overlayBadge,
    borderWidth: 1,
    borderColor: colors.overlayBadgeBorder,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: colors.textInverseStrong,
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  heroTitle: { fontSize: 31, fontWeight: "900", color: colors.white, lineHeight: 37, letterSpacing: -0.7 },
  heroSub: { fontSize: 13, color: colors.textInverseMuted, marginTop: 8, lineHeight: 20 },
});
