// British Snooker Rules
// 15 Red balls (1 point each) + 6 Colored balls with specific values

export type BallType =
  | "red"
  | "yellow"
  | "green"
  | "brown"
  | "blue"
  | "pink"
  | "black";

export interface Ball {
  type: BallType;
  value: number;
  color: string;
  name: string;
}

const COLORED_BALLS: Record<Exclude<BallType, "red">, Ball> = {
  yellow: { type: "yellow", value: 2, color: "#FFD700", name: "Amarela (2)" },
  green: { type: "green", value: 3, color: "#228B22", name: "Verde (3)" },
  brown: { type: "brown", value: 4, color: "#8B4513", name: "Castanha (4)" },
  blue: { type: "blue", value: 5, color: "#0000FF", name: "Azul (5)" },
  pink: { type: "pink", value: 6, color: "#FF69B4", name: "Rosa (6)" },
  black: { type: "black", value: 7, color: "#000000", name: "Preta (7)" },
};

const RED_BALL: Ball = {
  type: "red",
  value: 1,
  color: "#FF0000",
  name: "Red (1)",
};

export const RED_BALL_COUNT = 15;

export const SnookerCalculator = {
  // Get red balls (9 of them)
  getRedBalls(): Ball[] {
    return Array.from({ length: RED_BALL_COUNT }, () => RED_BALL);
  },

  // Get colored balls
  getColoredBalls(): Ball[] {
    return Object.values(COLORED_BALLS);
  },

  getAllBalls(): Ball[] {
    return [RED_BALL, ...Object.values(COLORED_BALLS)];
  },

  // Get ball info by type
  getBallInfo(type: BallType): Ball {
    if (type === "red") {
      return RED_BALL;
    }
    return COLORED_BALLS[type];
  },

  // Get ball points
  getBallPoints(type: BallType): number {
    if (type === "red") {
      return 1;
    }
    return COLORED_BALLS[type].value;
  },

  // Get ball display name
  getBallName(type: BallType): string {
    if (type === "red") {
      return "Red (1)";
    }
    return COLORED_BALLS[type].name;
  },

  // Get ball color for UI
  getBallColor(type: BallType): string {
    if (type === "red") {
      return "#FF0000";
    }
    return COLORED_BALLS[type].color;
  },

  // Penalty for foul
  getFoulPenalty(type: BallType): number {
    if (type === "red") {
      return 1;
    }

    return Math.max(4, COLORED_BALLS[type].value); // Minimum penalty in snooker
  },

  // Check if it's a valid ball
  isValidBall(type: BallType): boolean {
    return [
      "red",
      "yellow",
      "green",
      "brown",
      "blue",
      "pink",
      "black",
    ].includes(type);
  },

  // Calculate total points from rounds
  calculateTotalPoints(
    rounds: Array<{ ballType?: BallType; points: number; penalty: number }>,
  ): number {
    return rounds.reduce((total, round) => {
      return total + round.points + round.penalty;
    }, 0);
  },

  calculatePointsOnTable(
    redsLeft: number,
    nextBallRequired: "red" | "color" | "sequence",
    sequenceIndex: number,
  ): number {
    if (redsLeft > 0 || nextBallRequired === "color") {
      const redPoints = redsLeft * (1 + 7);
      const currentColorValue = nextBallRequired === "color" ? 7 : 0;
      const sequencePoints = 2 + 3 + 4 + 5 + 6 + 7;
      return redPoints + currentColorValue + sequencePoints;
    } else {
      const colorOrder = [2, 3, 4, 5, 6, 7];
      return colorOrder.slice(sequenceIndex).reduce((a, b) => a + b, 0);
    }
  },
};
