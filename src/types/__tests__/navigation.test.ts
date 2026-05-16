import type { RootStackParamList } from "../navigation";

describe("navigation types", () => {
  it("defines expected stack routes", () => {
    const routes: Array<keyof RootStackParamList> = [
      "HomeStack",
      "MainApp",
      "Game",
      "GameMode",
      "PlayersList",
      "PlayerDetails",
    ];

    expect(routes).toHaveLength(6);
  });

  it("requires player id param for PlayerDetails", () => {
    type PlayerDetailsParams = RootStackParamList["PlayerDetails"];
    const params: PlayerDetailsParams = { id: "player-1" };

    expect(params.id).toBe("player-1");
  });

  it("uses undefined params for screens without route data", () => {
    const gameParams: RootStackParamList["Game"] = undefined;
    const homeParams: RootStackParamList["HomeStack"] = undefined;

    expect(gameParams).toBeUndefined();
    expect(homeParams).toBeUndefined();
  });
});
