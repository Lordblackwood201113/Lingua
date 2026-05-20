import { useAuth, useClerk } from "@clerk/expo";
import { Link, Redirect } from "expo-router";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();

  if (!isLoaded) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <View className="flex-1 justify-center items-center gap-6 px-6">
      <Text className="h3 text-center color-lingua-purple">Lingua</Text>
      <Link href="/onboarding" className="body-lg text-lingua-purple underline">
        Open onboarding
      </Link>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => signOut()}
        className="bg-lingua-purple rounded-2xl py-3 px-8 mt-4"
      >
        <Text
          className="body-md text-white"
          style={{ fontFamily: "Poppins-SemiBold" }}
        >
          Log out
        </Text>
      </TouchableOpacity>
    </View>
  );
}
