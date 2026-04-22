import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "@/src/theme";

interface AuthGridOverlayProps {
  verticalLines?: number;
  horizontalLines?: number;
  lineColor?: string;
}

export function AuthGridOverlay({
  verticalLines = 10,
  horizontalLines = 12,
  lineColor = colors.overlayGrid,
}: AuthGridOverlayProps) {
  const vertical = Array.from({ length: verticalLines - 1 }, (_, idx) => idx + 1);
  const horizontal = Array.from({ length: horizontalLines - 1 }, (_, idx) => idx + 1);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {vertical.map((line) => (
        <View
          key={`v-${line}`}
          style={[
            styles.verticalLine,
            { left: `${(line / verticalLines) * 100}%`, backgroundColor: lineColor },
          ]}
        />
      ))}
      {horizontal.map((line) => (
        <View
          key={`h-${line}`}
          style={[
            styles.horizontalLine,
            { top: `${(line / horizontalLines) * 100}%`, backgroundColor: lineColor },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  verticalLine: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
  },
  horizontalLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
  },
});
