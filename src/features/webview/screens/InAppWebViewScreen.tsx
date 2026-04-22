import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import type { ComponentType } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { WebViewProps } from "react-native-webview";

import { colors, spacing, typography } from "@/src/theme";

interface InAppWebViewScreenProps {
  title: string;
  uri: string;
}

export default function InAppWebViewScreen({ title, uri }: InAppWebViewScreenProps) {
  let WebViewComponent: ComponentType<WebViewProps> | null = null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    WebViewComponent = require("react-native-webview").WebView as ComponentType<WebViewProps>;
  } catch {
    WebViewComponent = null;
  }

  if (!WebViewComponent) {
    return (
      <SafeAreaView style={s.root}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backButton} hitSlop={8}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text numberOfLines={1} style={s.title}>
            {title}
          </Text>
        </View>
        <View style={s.fallback}>
          <Text style={s.fallbackTitle}>WebView Native Module Missing</Text>
          <Text style={s.fallbackText}>
            Rebuild your Android app (`npx expo run:android`) so `react-native-webview` is included.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backButton} hitSlop={8}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text numberOfLines={1} style={s.title}>
          {title}
        </Text>
      </View>

      <WebViewComponent
        source={{ uri }}
        startInLoadingState
        renderLoading={() => (
          <View style={s.loader}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    height: 52,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: typography.body,
    fontWeight: "700",
  },
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  fallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  fallbackTitle: {
    fontSize: typography.h3,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  fallbackText: {
    fontSize: typography.body,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 22,
  },
});
