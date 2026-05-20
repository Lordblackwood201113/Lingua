import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center gap-6">
      <Text className="h3 text-center color-lingua-purple">Lingua</Text>
      <Link href="/onboarding" className="body-lg text-lingua-purple underline">
        Open onboarding
      </Link>
    </View>
  );
}
