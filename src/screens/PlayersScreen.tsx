import React, { useState } from "react";
import { StyleSheet, Text, View, FlatList, Pressable } from "react-native";
import { useTranslation } from "react-i18next";

import PlayerModal from "../components/Player/PlayerModal";
import EmptyList from "../components/EmptyList";
import FloatingButton from "../components/FloatingButton";
import { useSnooker } from "../context/SnookerContext";
import { BACKGROUND_COLOR } from "../colorPallet";
import { PlayerItem } from "../components";

export const PlayersScreen = () => {
  const { t } = useTranslation();
  const { players } = useSnooker();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <FlatList
          data={players}
          renderItem={({ item }) => <PlayerItem item={item} />}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <Text style={styles.columnHeader}>{t("players.name")}</Text>
              <Text style={styles.columnHeader}>{t("players.info")}</Text>
            </View>
          }
          ListEmptyComponent={<EmptyList />}
        />
      </View>

      <FloatingButton text="+" onPress={() => setModalVisible(true)} />
      <PlayerModal isVisible={modalVisible} setModalVisible={setModalVisible} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  headerContainer: {
    flexDirection: "row",
    backgroundColor: "#061a0b",
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "#FFD700",
  },
  columnHeader: {
    color: "#FFD700",
    textAlign: "center",
    fontWeight: "bold",
    flex: 1,
  },
});
