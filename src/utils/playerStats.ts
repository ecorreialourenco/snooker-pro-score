import { Game, Player } from "@/types";

export const applyGameResultToPlayer = (
  player: Player,
  playerScore: number,
  opponentScore: number,
): Player => {
  const gamesPlayed = player.gamesPlayed + 1;
  const totalScore = player.totalScore + playerScore;

  return {
    ...player,
    gamesPlayed,
    totalScore,
    rank: totalScore / gamesPlayed,
    wins: playerScore > opponentScore ? player.wins + 1 : player.wins,
  };
};

export const finalizeGame = (game: Game): Game => ({
  ...game,
  status: "completed",
  completedAt: new Date().toISOString(),
});
