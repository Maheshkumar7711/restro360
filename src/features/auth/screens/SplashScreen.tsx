import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Image, StatusBar, StyleSheet, Text, View } from "react-native";

import { images } from "@/src/constants/images";
import { AuthGridOverlay } from "@/src/features/auth/components";
import { colors, shadows } from "@/src/theme";

const { width, height } = Dimensions.get("window");

export default function SplashScreen({ onFinish }: { onFinish?: () => void }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, onFinish, scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={[colors.primaryDark, colors.primary, colors.primaryLight]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <AuthGridOverlay lineColor={colors.overlayGridStrong} horizontalLines={18} verticalLines={10} />

      <View style={[styles.ring, styles.ring1]} />
      <View style={[styles.ring, styles.ring2]} />
      <View style={[styles.ring, styles.ring3]} />

      <View style={styles.glow1} />
      <View style={styles.glow2} />

      <Animated.View
        style={[styles.logoWrap, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        <View style={styles.iconBox}>
          <Image source={images.appIcon} style={styles.logo} />
        </View>

        <View style={styles.brandRow}>
          <Text style={styles.brandText}>
            Restro<Text style={styles.brandDim}>360</Text>
          </Text>
        </View>
        <Text style={styles.tagline}>The Restaurant Standard</Text>
        <Text style={styles.subtitle}>Manage your restaurant with confidence.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  ring: {
    position: "absolute",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.overlayBadge,
  },
  ring1: {
    width: width * 0.7,
    height: width * 0.7,
    top: -width * 0.15,
    left: -width * 0.15,
  },
  ring2: {
    width: width * 0.45,
    height: width * 0.45,
    bottom: height * 0.12,
    right: -width * 0.1,
  },
  ring3: {
    width: width * 0.25,
    height: width * 0.25,
    top: height * 0.1,
    right: width * 0.1,
  },
  glow1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -80,
    right: -80,
    backgroundColor: colors.overlaySplashGlowStrong,
  },
  glow2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    bottom: -50,
    left: -60,
    backgroundColor: colors.overlaySplashGlowSoft,
  },
  logoWrap: {
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 108,
    height: 108,
    borderRadius: 34,
    backgroundColor: colors.overlaySurfaceStrong,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.splashLogo,
    borderWidth: 6,
    borderColor: colors.overlayBadgeBorder,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 14,
    tintColor: colors.primary,
  },
  brandRow: {
    marginTop: 4,
  },
  brandText: {
    fontSize: 34,
    fontWeight: "900",
    color: colors.white,
    letterSpacing: -0.8,
  },
  brandDim: {
    color: colors.textInverseSoft,
  },
  tagline: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textInverseMuted,
    letterSpacing: 1.8,
    textTransform: "uppercase",
    marginTop: -2,
  },
  subtitle: {
    marginTop: 10,
    color: colors.textInverseMedium,
    fontSize: 13,
    textAlign: "center",
  },
});
