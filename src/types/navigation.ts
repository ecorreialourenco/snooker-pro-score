import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  HomeStack: undefined;
  MainApp: undefined;
  Game: undefined;
  GameMode: undefined;
  PlayersList: undefined;
  PlayerDetails: { id: string };
};

export type GameScreenProps = NativeStackScreenProps<RootStackParamList, "Game">;
export type PlayerDetailsProps = NativeStackScreenProps<
  RootStackParamList,
  "PlayerDetails"
>;
