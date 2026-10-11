import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { useState } from "react";
import { colors } from "../../../theme";

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export function Input({
  label,
  error,
  onFocus,
  onBlur,
  editable = true,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus: TextInputProps["onFocus"] = (event) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur: TextInputProps["onBlur"] = (event) => {
    setIsFocused(false);
    onBlur?.(event);
  };

  const isError = Boolean(error);

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        {...props}
        editable={editable}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          isError && styles.inputError,
          !editable && styles.inputDisabled,
          style,
        ]}
        placeholderTextColor={colors.muted}
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: colors.foreground,
    marginBottom: 6,
    textAlign: "right",
    fontFamily: "Peyda-SemiBold",
  },
  input: {
    width: "100%",
    height: 48,

    textAlign: "right",

    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,

    paddingHorizontal: 12,

    backgroundColor: colors.background,
    color: colors.foreground,

    fontSize: 16,
    fontFamily: "Peyda-Regular",
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  inputError: {
    borderColor: colors.error,
  },
  inputDisabled: {
    opacity: 0.5,
  },
  error: {
    marginTop: 5,
    fontSize: 12,
    color: colors.error,
    textAlign: "right",
    fontFamily: "Peyda-Regular",
  },
});
