import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import type { Language, LanguageCode } from "@/types/learning";

const SELECTED_BG = "#F5F2FE";
const SEARCH_BG = "#F2F3F8";

export default function LanguageSelection() {
  const [selected, setSelected] = useState<LanguageCode>("es");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6">
        {/* Header */}
        <View className="flex-row items-center justify-center py-2">
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={12}
            className="absolute left-0"
          >
            <Ionicons name="chevron-back" size={26} color="#0D132B" />
          </TouchableOpacity>
          <Text className="h4 text-text-primary" style={{ fontFamily: "Poppins-SemiBold" }}>
            Choose a language
          </Text>
        </View>

        {/* Search */}
        <View
          className="flex-row items-center rounded-full px-4 mt-4"
          style={{ backgroundColor: SEARCH_BG, height: 48 }}
        >
          <Ionicons name="search" size={18} color="#9CA3AF" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search languages"
            placeholderTextColor="#9CA3AF"
            className="flex-1 ml-2 text-text-primary body-md"
            style={{ fontFamily: "Poppins-Regular" }}
          />
        </View>

        {/* Popular label */}
        <Text
          className="text-text-primary mt-5 mb-2"
          style={{ fontFamily: "Poppins-SemiBold", fontSize: 14 }}
        >
          Popular
        </Text>

        {/* Language list */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 16 }}
          className="flex-1"
        >
          {filtered.map((language) => (
            <LanguageRow
              key={language.code}
              language={language}
              selected={selected === language.code}
              onPress={() => setSelected(language.code)}
            />
          ))}
        </ScrollView>

        {/* Confirmation button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.back()}
          className="bg-lingua-purple rounded-2xl py-4 px-6 flex-row items-center justify-center"
        >
          <Text
            className="body-lg text-white"
            style={{ fontFamily: "Poppins-SemiBold" }}
          >
            Confirm
          </Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#FFFFFF"
            style={{ position: "absolute", right: 20 }}
          />
        </TouchableOpacity>
      </View>

      {/* Earth illustration anchored to the bottom */}
      <Image
        source={images.earth}
        style={{ width: "100%", height: 140, marginTop: 8 }}
        contentFit="contain"
      />
    </SafeAreaView>
  );
}

type LanguageRowProps = {
  language: Language;
  selected: boolean;
  onPress: () => void;
};

function LanguageRow({ language, selected, onPress }: LanguageRowProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className="flex-row items-center rounded-2xl px-3 py-3 mb-2"
      style={{
        backgroundColor: selected ? SELECTED_BG : "#FFFFFF",
        borderWidth: 1,
        borderColor: selected ? "#6C4EF5" : "#EEF0F4",
      }}
    >
      {/* Flag */}
      <View
        className="rounded-full overflow-hidden items-center justify-center"
        style={{ width: 44, height: 44, backgroundColor: "#F2F3F8" }}
      >
        <Image
          source={{ uri: language.flag }}
          style={{ width: 44, height: 44 }}
          contentFit="cover"
        />
      </View>

      {/* Name + learners */}
      <View className="flex-1 ml-3">
        <Text
          className="text-text-primary"
          style={{ fontFamily: "Poppins-SemiBold", fontSize: 15 }}
        >
          {language.name}
        </Text>
        <Text
          className="text-text-secondary"
          style={{ fontFamily: "Poppins-Regular", fontSize: 12, marginTop: 2 }}
        >
          {language.learners} learners
        </Text>
      </View>

      {/* Trailing indicator */}
      {selected ? (
        <View
          className="items-center justify-center rounded-full bg-lingua-purple"
          style={{ width: 26, height: 26 }}
        >
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        </View>
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );
}
