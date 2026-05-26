import type { PropsWithChildren } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { chrome } from "../utils/theme";

type Props = PropsWithChildren<{
  active?: boolean;
  danger?: boolean;
  onPress: () => void;
}>;

export function ReaderButton({ active = false, danger = false, onPress, children }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        active && styles.active,
        danger && styles.danger,
        pressed && styles.pressed
      ]}
    >
      <Text style={[styles.text, active && styles.activeText, danger && styles.dangerText]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 34,
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: chrome.border,
    paddingHorizontal: 10,
    backgroundColor: chrome.surfaceMuted
  },
  active: {
    borderColor: chrome.accent,
    backgroundColor: "rgba(94, 194, 255, 0.18)"
  },
  activeText: {
    color: chrome.accent
  },
  danger: {
    borderColor: "rgba(255, 114, 114, 0.5)"
  },
  dangerText: {
    color: chrome.danger
  },
  pressed: {
    opacity: 0.7
  },
  text: {
    color: chrome.text,
    fontSize: 12,
    fontWeight: "700"
  }
});
