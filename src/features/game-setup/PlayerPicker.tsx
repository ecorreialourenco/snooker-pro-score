import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { Player } from "@/types";
import { colors, sharedStyles, spacing } from "@/theme";

type PlayerPickerProps = {
  players: Player[];
  selectedPlayer1: Player | null;
  selectedPlayer2: Player | null;
  onSelectPlayer: (player: Player) => void;
  onClearPlayer1: () => void;
  onClearPlayer2: () => void;
  onCancel: () => void;
  onStart: () => void;
};

export const PlayerPicker = ({
  players,
  selectedPlayer1,
  selectedPlayer2,
  onSelectPlayer,
  onClearPlayer1,
  onClearPlayer2,
  onCancel,
  onStart,
}: PlayerPickerProps) => {
  const { t } = useTranslation();
  const canStart = Boolean(selectedPlayer1 && selectedPlayer2);

  return (
    <View style={sharedStyles.screen}>
      <Text style={sharedStyles.title}>{t("game.selectPlayers")}</Text>

      <View style={styles.playersSelectionContainer}>
        <PlayerColumn
          title={t("game.player1")}
          selected={selectedPlayer1}
          players={players}
          onSelect={onSelectPlayer}
          onClear={onClearPlayer1}
          clearLabel={t("common.delete")}
        />

        <View style={styles.vsContainer}>
          <Text style={styles.vsText}>{t("common.vs")}</Text>
        </View>

        <PlayerColumn
          title={t("game.player2")}
          selected={selectedPlayer2}
          players={players.filter((p) => p.id !== selectedPlayer1?.id)}
          onSelect={onSelectPlayer}
          onClear={onClearPlayer2}
          clearLabel={t("common.delete")}
        />
      </View>

      <View style={styles.actionButtonsContainer}>
        <Pressable style={styles.cancelButton} onPress={onCancel}>
          <Text style={sharedStyles.primaryButtonText}>{t("common.cancel")}</Text>
        </Pressable>
        <Pressable
          style={[
            sharedStyles.primaryButton,
            styles.startButton,
            !canStart && styles.disabledButton,
          ]}
          onPress={onStart}
          disabled={!canStart}
        >
          <Text style={sharedStyles.primaryButtonText}>{t("game.startGame")}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const PlayerColumn = ({
  title,
  selected,
  players,
  onSelect,
  onClear,
  clearLabel,
}: {
  title: string;
  selected: Player | null;
  players: Player[];
  onSelect: (player: Player) => void;
  onClear: () => void;
  clearLabel: string;
}) => (
  <View style={styles.selectionColumn}>
    <Text style={styles.columnTitle}>{title}</Text>
    {selected ? (
      <View style={styles.selectedPlayerCard}>
        <Text style={styles.selectedPlayerName}>{selected.name}</Text>
        <Pressable onPress={onClear} style={styles.removeButton}>
          <Text style={styles.removeButtonText}>{clearLabel}</Text>
        </Pressable>
      </View>
    ) : (
      <FlatList
        data={players}
        renderItem={({ item }) => (
          <Pressable style={styles.playerOption} onPress={() => onSelect(item)}>
            <Text style={styles.playerOptionText}>{item.name}</Text>
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    )}
  </View>
);

const styles = StyleSheet.create({
  playersSelectionContainer: {
    flexDirection: "row",
    flex: 1,
    gap: 10,
    marginBottom: spacing.lg,
  },
  selectionColumn: { flex: 1 },
  columnTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  playerOption: {
    backgroundColor: colors.darkCard,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: 8,
    borderColor: colors.gold,
    borderWidth: 1,
  },
  playerOptionText: { color: colors.text, fontSize: 14 },
  selectedPlayerCard: {
    backgroundColor: colors.gold,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedPlayerName: {
    color: colors.black,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: spacing.sm,
  },
  removeButton: {
    backgroundColor: colors.danger,
    padding: spacing.sm,
    borderRadius: 5,
    alignItems: "center",
  },
  removeButtonText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "bold",
  },
  vsContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 0.3,
  },
  vsText: {
    color: colors.gold,
    fontSize: 20,
    fontWeight: "bold",
  },
  actionButtonsContainer: { flexDirection: "row", gap: 10 },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderColor: colors.border,
    borderStyle: "solid",
    borderRadius: 40,
    backgroundColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  startButton: { flex: 1 },
  disabledButton: {
    backgroundColor: colors.disabled,
    opacity: 0.5,
  },
});
