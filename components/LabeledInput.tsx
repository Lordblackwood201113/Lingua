import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { TextInput, TouchableOpacity, View, Text } from "react-native";
import type { KeyboardTypeOptions } from "react-native";

import { colors } from "@/constants/colors";

type LabeledInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  secure?: boolean;
};

export function LabeledInput({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  autoCapitalize = "none",
  secure = false,
}: LabeledInputProps) {
  const [hidden, setHidden] = useState(secure);

  return (
    <View className="bg-background border border-border-default rounded-2xl px-4 py-3">
      <Text className="caption text-text-secondary">{label}</Text>
      <View className="flex-row items-center">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          secureTextEntry={hidden}
          style={{
            flex: 1,
            fontFamily: "Poppins-Medium",
            fontSize: 15,
            color: colors.textPrimary,
            paddingVertical: 2,
          }}
        />
        {secure ? (
          <TouchableOpacity
            onPress={() => setHidden((prev) => !prev)}
            hitSlop={8}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}
