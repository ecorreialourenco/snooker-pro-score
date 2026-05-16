import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import { LanguageSelector } from "../components/LanguageSelector";
import { RootStackParamList } from "../types/navigation";
import { BACKGROUND_COLOR, TEXT_COLOR } from "../colorPallet";

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, "HomeStack">;

export default function HomeScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <LanguageSelector />
      </View>

      <View style={styles.contentSection}>
        <View style={styles.iconContainer}>
          <Ionicons name="bowling-ball" size={120} color="#FFD700" />
        </View>

        <Text style={styles.title}>{t("home.title")}</Text>
        <Text style={styles.subtitle}>{t("home.subtitle")}</Text>

        <Text style={styles.description}>{t("home.description")}</Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate("MainApp", { screen: "Players" })}
        >
          <Text style={styles.mainButtonText}>{t("home.letsPlay")}</Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color={BACKGROUND_COLOR}
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    justifyContent: "space-between",
  },
  topSection: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  contentSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  iconContainer: {
    marginBottom: 40,
    opacity: 0.9,
  },
  title: {
    color: TEXT_COLOR,
    fontSize: 32,
    fontFamily: "Courier New",
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    color: "#FFD700",
    fontSize: 18,
    fontFamily: "Courier New",
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  description: {
    color: TEXT_COLOR,
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
  },
  buttonSection: {
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  mainButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  mainButtonText: {
    color: BACKGROUND_COLOR,
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "Courier New",
  },
});
