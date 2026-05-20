import { useSignUp } from "@clerk/expo";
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

export default function SignUp() {
  const { signUp, fetchStatus } = useSignUp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password || fetchStatus === "fetching") return;

    const { error } = await signUp.password({
      emailAddress: email,
      password,
    });

    if (error) {
      Alert.alert("Sign up failed", describeClerkError(error));
      return;
    }

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) {
      Alert.alert("Sign up failed", describeClerkError(sendError));
      return;
    }

    setShowVerification(true);
  };

  const handleVerify = async (code: string) => {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      return { error: describeClerkError(error) };
    }

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: () => {
          router.replace("/");
        },
      });
      setShowVerification(false);
      return;
    }

    return { error: "Sign-up not complete. Please try again." };
  };

  const handleResend = async () => {
    await signUp.verifications.sendEmailCode();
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
          {/* Back button */}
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

          {/* Heading */}
          <View className="mt-4">
            <Text className="h1 text-text-primary">Create your account</Text>
            <Text className="body-md text-text-secondary mt-2">
              Start your language journey today ✨
            </Text>
          </View>

          {/* Mascot */}
          <View className="items-center my-4">
            <Image
              source={images.mascotAuth}
              style={{ width: 160, height: 160 }}
              contentFit="contain"
            />
          </View>

          {/* Form */}
          <View className="gap-3">
            <LabeledInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="you@example.com"
            />
            <LabeledInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secure
            />
          </View>

          {/* Primary CTA */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleSubmit}
            className="bg-lingua-purple rounded-2xl py-4 mt-4 items-center"
          >
            <Text
              className="body-lg text-white"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Sign Up
            </Text>
          </TouchableOpacity>

          {/* Social auth */}
          <View className="mt-5">
            <SocialAuthButtons />
          </View>

          {/* Footer link */}
          <View className="flex-row justify-center items-center mt-6 mb-4">
            <Text className="body-sm text-text-secondary">
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/sign-in")}>
              <Text
                className="body-sm text-lingua-purple"
                style={{ fontFamily: "Poppins-SemiBold" }}
              >
                Log in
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

      {/* Required for sign-up flows. Clerk bot protection is enabled by default */}
      <View nativeID="clerk-captcha" />
    </SafeAreaView>
  );
}
