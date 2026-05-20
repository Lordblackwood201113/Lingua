import { useSSO } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import * as AuthSession from "expo-auth-session";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { colors } from "@/constants/colors";

WebBrowser.maybeCompleteAuthSession();

type OAuthStrategy =
  | "oauth_google"
  | "oauth_facebook"
  | "oauth_apple"
  | "oauth_linkedin_oidc";

type Provider = {
  strategy: OAuthStrategy;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  label: string;
};

const PROVIDERS: Provider[] = [
  {
    strategy: "oauth_google",
    iconName: "logo-google",
    iconColor: "#EA4335",
    label: "Continue with Google",
  },
  {
    strategy: "oauth_facebook",
    iconName: "logo-facebook",
    iconColor: "#1877F2",
    label: "Continue with Facebook",
  },
  {
    strategy: "oauth_apple",
    iconName: "logo-apple",
    iconColor: "#0D132B",
    label: "Continue with Apple",
  },
  {
    strategy: "oauth_linkedin_oidc",
    iconName: "logo-linkedin",
    iconColor: "#0A66C2",
    label: "Continue with LinkedIn",
  },
];

function describeError(err: unknown): string {
  if (err && typeof err === "object") {
    if ("errors" in err) {
      const list = (err as { errors?: { message?: string; longMessage?: string }[] })
        .errors;
      if (list?.[0])
        return list[0].longMessage || list[0].message || "Authentication failed";
    }
    if ("message" in err) {
      return (err as { message?: string }).message || "Authentication failed";
    }
  }
  return "Authentication failed";
}

type SocialButtonProps = {
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  label: string;
  loading: boolean;
  disabled: boolean;
  onPress: () => void;
};

function SocialButton({
  iconName,
  iconColor,
  label,
  loading,
  disabled,
  onPress,
}: SocialButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      className="bg-background border border-border-default rounded-2xl py-4 px-5 flex-row items-center"
      style={{ opacity: disabled && !loading ? 0.5 : 1 }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.linguaPurple} />
      ) : (
        <Ionicons name={iconName} size={22} color={iconColor} />
      )}
      <Text
        className="body-md text-text-primary ml-4"
        style={{ fontFamily: "Poppins-Medium" }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function SocialAuthButtons() {
  const { startSSOFlow } = useSSO();
  const [loadingStrategy, setLoadingStrategy] = useState<OAuthStrategy | null>(
    null,
  );

  const handlePress = useCallback(
    async (strategy: OAuthStrategy) => {
      if (loadingStrategy) return;
      setLoadingStrategy(strategy);
      try {
        const redirectUrl = AuthSession.makeRedirectUri({
          path: "oauth-callback",
        });
        const { createdSessionId, setActive } = await startSSOFlow({
          strategy,
          redirectUrl,
        });

        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
          router.replace("/");
        }
      } catch (err) {
        Alert.alert("Sign in failed", describeError(err));
      } finally {
        setLoadingStrategy(null);
      }
    },
    [loadingStrategy, startSSOFlow],
  );

  return (
    <View className="gap-3">
      <View className="flex-row items-center gap-3 my-2">
        <View className="flex-1 h-px bg-border-default" />
        <Text className="body-sm text-text-secondary">or continue with</Text>
        <View className="flex-1 h-px bg-border-default" />
      </View>

      {PROVIDERS.map((provider) => (
        <SocialButton
          key={provider.strategy}
          iconName={provider.iconName}
          iconColor={provider.iconColor}
          label={provider.label}
          loading={loadingStrategy === provider.strategy}
          disabled={loadingStrategy !== null}
          onPress={() => handlePress(provider.strategy)}
        />
      ))}
    </View>
  );
}
