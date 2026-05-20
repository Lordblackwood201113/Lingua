import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { colors } from "@/constants/colors";

const CODE_LENGTH = 6;

type VerificationModalProps = {
  visible: boolean;
  email: string;
  onClose: () => void;
  onVerify: (code: string) => Promise<{ error?: string | null } | void>;
  onResend?: () => Promise<void> | void;
};

export function VerificationModal({
  visible,
  email,
  onClose,
  onVerify,
  onResend,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (visible) {
      setCode("");
      setErrorMessage(null);
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(focusTimer);
    }
  }, [visible]);

  const handleChange = async (text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, CODE_LENGTH);
    setCode(digits);
    if (errorMessage) {
      setErrorMessage(null);
    }
    if (digits.length === CODE_LENGTH && !submitting) {
      setSubmitting(true);
      try {
        const result = await onVerify(digits);
        if (result && "error" in result && result.error) {
          setErrorMessage(result.error);
          setCode("");
          inputRef.current?.focus();
        }
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleResend = async () => {
    if (!onResend) return;
    setErrorMessage(null);
    setCode("");
    await onResend();
    inputRef.current?.focus();
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: "rgba(13, 19, 43, 0.5)",
        }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1, justifyContent: "flex-end" }}
        >
          {/* Stop touches inside the sheet from dismissing the modal */}
          <Pressable onPress={() => {}}>
            <View
              className="bg-background px-6 pt-6 pb-10"
              style={{
                borderTopLeftRadius: 28,
                borderTopRightRadius: 28,
              }}
            >
              {/* Close button */}
              <View className="flex-row justify-end">
                <TouchableOpacity onPress={onClose} hitSlop={12}>
                  <Ionicons
                    name="close"
                    size={24}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>

              {/* Icon */}
              <View className="items-center mt-1">
                <View
                  className="rounded-full items-center justify-center"
                  style={{
                    width: 64,
                    height: 64,
                    backgroundColor: "#EEEAFE",
                  }}
                >
                  <Ionicons
                    name="mail-outline"
                    size={28}
                    color={colors.linguaPurple}
                  />
                </View>
              </View>

              {/* Heading */}
              <Text className="h2 text-text-primary text-center mt-4">
                Check your email
              </Text>
              <Text className="body-md text-text-secondary text-center mt-2">
                We sent a 6-digit verification code to{"\n"}
                <Text style={{ fontFamily: "Poppins-Medium" }}>
                  {email || "your email"}
                </Text>
                . Enter it below to continue.
              </Text>

              {/* Code boxes */}
              <Pressable onPress={focusInput} className="mt-6">
                <View className="flex-row justify-between">
                  {Array.from({ length: CODE_LENGTH }).map((_, index) => {
                    const digit = code[index] ?? "";
                    const isActive = index === code.length;
                    return (
                      <View
                        key={index}
                        className="bg-surface rounded-2xl items-center justify-center"
                        style={{
                          width: 46,
                          height: 56,
                          borderWidth: 1.5,
                          borderColor: isActive
                            ? colors.linguaPurple
                            : colors.border,
                        }}
                      >
                        <Text
                          className="text-text-primary"
                          style={{
                            fontFamily: "Poppins-SemiBold",
                            fontSize: 22,
                          }}
                        >
                          {digit}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </Pressable>

              <TextInput
                ref={inputRef}
                value={code}
                onChangeText={handleChange}
                keyboardType="number-pad"
                maxLength={CODE_LENGTH}
                textContentType="oneTimeCode"
                autoComplete="sms-otp"
                caretHidden
                editable={!submitting}
                style={{
                  position: "absolute",
                  opacity: 0,
                  width: 1,
                  height: 1,
                }}
              />

              {submitting ? (
                <View className="mt-4 items-center">
                  <ActivityIndicator color={colors.linguaPurple} />
                </View>
              ) : null}

              {errorMessage ? (
                <Text
                  className="body-sm text-center mt-4"
                  style={{ color: "#d32f2f" }}
                >
                  {errorMessage}
                </Text>
              ) : null}

              <Text className="body-sm text-text-secondary text-center mt-6">
                Didn&apos;t get a code?{" "}
                <Text
                  onPress={handleResend}
                  className="text-lingua-purple"
                  style={{ fontFamily: "Poppins-SemiBold" }}
                  suppressHighlighting
                >
                  Resend
                </Text>
              </Text>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}
