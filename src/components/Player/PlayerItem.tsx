import React from "react";
import { StyleSheet, Text, View, Pressable, Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useSnooker } from "../../context/SnookerContext";
import { TEXT_COLOR } from "../../colorPallet";
import { Player } from "../../types";
import { RootStackParamList } from "../../types/navigation";

type ItemProps = { item: Player };

export const PlayerItem = ({ item }: ItemProps) => {
  const { t } = useTranslation();
  const { removePlayer } = useSnooker();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleRemovePlayer = (playerId: string, playerName: string) => {
    Alert.alert(
      t("players.deletePlayer"),
      t("players.confirmDeleteMessage", { name: playerName }),
      [
        { text: t("common.cancel"), onPress: () => {} },
        {
          text: t("common.delete"),
          onPress: async () => {
            try {
              await removePlayer(playerId);
            } catch (error) {
              Alert.alert(t("common.error"), t("players.deleteError"));
            }
          },
        },
      ],
    );
  };

  return (
    <Pressable
      style={styles.playerRow}
      onPress={() =>
        navigation.navigate("PlayerDetails", {
          id: item.id,
        })
      }
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.playerColumn}>{item?.name}</Text>
      </View>
      <View style={styles.statsContainer}>
        <Text style={styles.playerColumn}>
          {t("playerDetail.rank")}: {item?.rank}
        </Text>
        <Text style={styles.playerColumn}>
          {t("playerDetail.games")}: {item?.gamesPlayed}
        </Text>
      </View>
      <Pressable
        style={styles.deleteButton}
        onPress={() => handleRemovePlayer(item.id, item.name)}
      >
        <Text style={styles.deleteButtonText}>✕</Text>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  playerRow: {
    flexDirection: "row",
    gap: 10,
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    alignItems: "center",
  },
  playerColumn: {
    color: TEXT_COLOR,
    fontSize: 14,
    fontFamily: "Courier New",
  },
  statsContainer: {
    gap: 5,
    marginRight: 10,
  },
  deleteButton: {
    padding: 8,
    backgroundColor: "#8B0000",
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: TEXT_COLOR,
    fontSize: 18,
    fontWeight: "bold",
  },
});
