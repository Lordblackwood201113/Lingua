import { useSignIn } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LabeledInput } from "@/components/LabeledInput";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { VerificationModal } from "@/components/VerificationModal";
import { colors } from "@/constants/colors";
import { images } from "@/constants/images";

function describeClerkError(error: unknown): string {
  if (error && typeof error === "object" && "errors" in error) {
    const list = (error as { errors?: { message?: string; longMessage?: string }[] }).errors;
    if (list && list[0]) return list[0].longMessage || list[0].message || "Something went wrong";
  }
  if (error && typeof error === "object" && "message" in error) {
    return (error as { message?: string }).message || "Something went wrong";
  }
  return "Something went wrong";
}

export default function SignIn() {
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const handleSubmit = async () => {
    if (!email || fetchStatus === "fetching") return;

    const { error } = await signIn.emailCode.sendCode({
      emailAddress: email,
    });
    if (error) {
      Alert.alert("Sign in failed", describeClerkError(error));
      return;
    }

    setShowVerification(true);
  };

  const handleVerify = async (code: string) => {
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (error) {
      return { error: describeClerkError(error) };
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: () => {
          router.replace("/");
        },
      });
      setShowVerification(false);
      return;
    }

    return { error: "Sign-in not complete. Please try again." };
  };

  const handleResend = async () => {
    await signIn.emailCode.sendCode({ emailAddress: email });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={12}
            className="mt-2"
          >
            <Ionicons
              name="chevron-back"
              size={26}
              color={colors.textPrimary}
            />
          </TouchableOpacity>

          <View className="mt-4">
            <Text className="h1 text-text-primary">Welcome back</Text>
            <Text className="body-md text-text-secondary mt-2">
              Sign in to continue learning ✨
            </Text>
          </View>

          <View className="items-center my-4">
            <Image
              source={images.mascotAuth}
              style={{ width: 160, height: 160 }}
              contentFit="contain"
            />
          </View>

          <View className="gap-3">
            <LabeledInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="you@example.com"
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleSubmit}
            className="bg-lingua-purple rounded-2xl py-4 mt-4 items-center"
          >
            <Text
              className="body-lg text-white"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Sign In
            </Text>
          </TouchableOpacity>

          <View className="mt-5">
            <SocialAuthButtons />
          </View>

          <View className="flex-row justify-center items-center mt-6 mb-4">
            <Text className="body-sm text-text-secondary">
              Don&apos;t have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/sign-up")}>
              <Text
                className="body-sm text-lingua-purple"
                style={{ fontFamily: "Poppins-SemiBold" }}
              >
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <VerificationModal
        visible={showVerification}
        email={email}
        onClose={() => setShowVerification(false)}
        onVerify={handleVerify}
        onResend={handleResend}
      />
    </SafeAreaView>
  );
}
