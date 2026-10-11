import { SymbolView } from "expo-symbols";
import { PropsWithChildren, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { colors } from "../../../theme";

export function Collapsible({
  children,
  render,
}: PropsWithChildren & { render: React.JSX.Element }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View>
      <Pressable
        style={({ pressed }) => [
          styles.heading,
          pressed && styles.pressedHeading,
        ]}
        onPress={() => setIsOpen((value) => !value)}
      >
        <View style={styles.card}>
          {render}
          <View style={styles.button}>
            <SymbolView
              name={{
                ios: "chevron.right",
                android: "chevron_right",
                web: "chevron_right",
              }}
              size={16}
              weight="bold"
              style={{ transform: [{ rotate: isOpen ? "-90deg" : "90deg" }] }}
            />
          </View>
        </View>
      </Pressable>
      {isOpen && (
        <Animated.View entering={FadeIn.duration(300)}>
          <View style={styles.content}>{children}</View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  card: {
    height: 110,
    marginBottom: 8,
    borderRadius: 6,
    backgroundColor: colors.background,
    margin: 6,
    padding: 6,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    direction: "rtl",
  },
  pressedHeading: {
    opacity: 0.7,
  },
  button: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    margin: 6,
  },
});
