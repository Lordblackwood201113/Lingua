import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";

/**
 * Render the onboarding screen with branding, headline, mascot with multilingual speech bubbles, and a "Get Started" call-to-action.
 *
 * The CTA navigates to the home route when pressed.
 *
 * @returns The React element representing the onboarding screen
 */
export default function Onboarding() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6">
        {/* Logo header */}
        <View className="flex-row items-center justify-center gap-2 mt-2">
          <Image
            source={images.mascotLogo}
            style={{ width: 36, height: 36 }}
            contentFit="contain"
          />
          <Text className="h3 text-text-primary">muolingo</Text>
        </View>

        {/* Headline */}
        <View className="mt-10">
          <Text className="h1 text-text-primary">Your AI language</Text>
          <Text className="h1 text-lingua-purple">teacher.</Text>
        </View>

        {/* Subtitle */}
        <Text className="body-lg text-text-secondary mt-3">
          Real conversations, personalized{"\n"}lessons, anytime, anywhere.
        </Text>

        {/* Mascot + speech bubbles */}
        <View className="flex-1 items-center justify-center">
          <View style={{ width: 320, height: 320, position: "relative" }}>
            {/* Mascot */}
            <Image
              source={images.mascotWelcome}
              style={{ width: 320, height: 320 }}
              contentFit="contain"
            />

            {/* Hello bubble — left of head, slightly below ¡Hola! */}
            <View
              className="absolute bg-surface rounded-2xl px-4 py-2"
              style={{ top: 40, left: 0 }}
            >
              <Text className="body-md text-text-primary">Hello!</Text>
            </View>

            {/* ¡Hola! bubble — top-right, above the raised paw */}
            <View
              className="absolute rounded-2xl px-4 py-2"
              style={{
                top: 8,
                right: 20,
                backgroundColor: "#EEEAFE",
              }}
            >
              <Text
                className="body-md"
                style={{ color: "#6C4EF5", fontFamily: "Poppins-Medium" }}
              >
                ¡Hola!
              </Text>
            </View>

            {/* 你好! bubble — right side, beside the raised paw */}
            <View
              className="absolute rounded-2xl px-4 py-2"
              style={{
                top: 78,
                right: 0,
                backgroundColor: "#FDECEC",
              }}
            >
              <Text
                className="body-md"
                style={{ color: "#E54B4B", fontFamily: "Poppins-Medium" }}
              >
                你好!
              </Text>
            </View>
          </View>
        </View>

        {/* CTA button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push("/")}
          className="bg-lingua-purple rounded-2xl py-4 px-6 mb-6 flex-row items-center justify-center"
        >
          <Text
            className="body-lg text-white"
            style={{ fontFamily: "Poppins-SemiBold" }}
          >
            Get Started
          </Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#FFFFFF"
            style={{ position: "absolute", right: 20 }}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
