import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import { useSnooker } from "../../context/SnookerContext";
import { BACKGROUND_COLOR, TEXT_COLOR } from "../../colorPallet";

type Props = {
  isVisible: boolean;
  setModalVisible: (val: boolean) => void;
};

const PlayerModal = ({ isVisible, setModalVisible }: Props) => {
  const { t } = useTranslation();
  const { addPlayer } = useSnooker();
  const [newPlayerName, setNewPlayerName] = useState("");

  const handleAddPlayer = async () => {
    if (!newPlayerName.trim()) {
      Alert.alert(t("common.error"), t("players.nameRequired"));
      return;
    }

    try {
      await addPlayer(newPlayerName);
      setNewPlayerName("");
      setModalVisible(false);
    } catch (error) {
      Alert.alert(t("common.error"), t("players.addPlayer"));
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{t("players.addPlayer")}</Text>
          <TextInput
            style={styles.input}
            placeholder={t("players.playerName")}
            placeholderTextColor="#888"
            value={newPlayerName}
            onChangeText={setNewPlayerName}
          />
          <View style={styles.modalButtons}>
            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>{t("common.cancel")}</Text>
            </Pressable>
            <Pressable style={styles.addButton} onPress={handleAddPlayer}>
              <Text style={styles.buttonText}>{t("players.addPlayer")}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PlayerModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: BACKGROUND_COLOR,
    borderRadius: 10,
    padding: 20,
    width: "80%",
    borderColor: "#FFD700",
    borderWidth: 2,
  },
  modalTitle: {
    color: TEXT_COLOR,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#1a1a1a",
    color: TEXT_COLOR,
    borderColor: "#FFD700",
    borderWidth: 1,
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "flex-end",
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#333",
    borderRadius: 5,
  },
  addButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#FFD700",
    borderRadius: 5,
  },
  buttonText: {
    fontWeight: "bold",
  },
});
