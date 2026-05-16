import {
  SnookerCalculator,
  RED_BALL_COUNT,
  BallType,
} from "../SnookerCalculator";

describe("SnookerCalculator", () => {
  describe("getBallPoints", () => {
    it.each([
      ["red", 1],
      ["yellow", 2],
      ["green", 3],
      ["brown", 4],
      ["blue", 5],
      ["pink", 6],
      ["black", 7],
    ] as [BallType, number][])(
      "returns %i points for %s ball",
      (type, points) => {
        expect(SnookerCalculator.getBallPoints(type)).toBe(points);
      },
    );
  });

  describe("getBallInfo", () => {
    it("returns red ball info", () => {
      const ball = SnookerCalculator.getBallInfo("red");
      expect(ball.type).toBe("red");
      expect(ball.value).toBe(1);
      expect(ball.color).toBe("#FF0000");
    });

    it("returns colored ball info", () => {
      const ball = SnookerCalculator.getBallInfo("black");
      expect(ball.type).toBe("black");
      expect(ball.value).toBe(7);
    });
  });

  describe("getBallName and getBallColor", () => {
    it("returns display name for each ball type", () => {
      expect(SnookerCalculator.getBallName("red")).toBe("Red (1)");
      expect(SnookerCalculator.getBallName("yellow")).toContain("2");
    });

    it("returns hex color for balls", () => {
      expect(SnookerCalculator.getBallColor("red")).toBe("#FF0000");
      expect(SnookerCalculator.getBallColor("blue")).toBe("#0000FF");
    });
  });

  describe("getFoulPenalty", () => {
    it("returns 1 for red foul", () => {
      expect(SnookerCalculator.getFoulPenalty("red")).toBe(1);
    });

    it("returns minimum 4 for colored fouls below 4", () => {
      expect(SnookerCalculator.getFoulPenalty("yellow")).toBe(4);
    });

    it("returns ball value when above minimum", () => {
      expect(SnookerCalculator.getFoulPenalty("black")).toBe(7);
    });
  });

  describe("isValidBall", () => {
    it("accepts all standard ball types", () => {
      const types: BallType[] = [
        "red",
        "yellow",
        "green",
        "brown",
        "blue",
        "pink",
        "black",
      ];
      types.forEach((type) => {
        expect(SnookerCalculator.isValidBall(type)).toBe(true);
      });
    });

    it("rejects unknown ball types", () => {
      expect(SnookerCalculator.isValidBall("white" as BallType)).toBe(false);
    });
  });

  describe("calculateTotalPoints", () => {
    it("sums points and penalties across rounds", () => {
      const total = SnookerCalculator.calculateTotalPoints([
        { ballType: "red", points: 1, penalty: 0 },
        { ballType: "blue", points: 5, penalty: 0 },
        { ballType: "yellow", points: 0, penalty: 4 },
      ]);
      expect(total).toBe(10);
    });

    it("returns 0 for empty rounds", () => {
      expect(SnookerCalculator.calculateTotalPoints([])).toBe(0);
    });
  });

  describe("calculatePointsOnTable", () => {
    it("counts reds plus colors phase when reds remain", () => {
      const points = SnookerCalculator.calculatePointsOnTable(15, "red", 0);
      // 15 reds × (1 + 7) + remaining color sequence (27)
      expect(points).toBe(15 * 8 + 27);
    });

    it("adds color value when next ball required is color", () => {
      const points = SnookerCalculator.calculatePointsOnTable(0, "color", 0);
      expect(points).toBe(7 + 27);
    });

    it("counts only remaining colors in sequence phase", () => {
      const points = SnookerCalculator.calculatePointsOnTable(0, "sequence", 0);
      expect(points).toBe(27);
    });

    it("returns only balls left in sequence from index", () => {
      expect(SnookerCalculator.calculatePointsOnTable(0, "sequence", 5)).toBe(7);
      expect(SnookerCalculator.calculatePointsOnTable(0, "sequence", 6)).toBe(0);
    });
  });

  describe("getRedBalls and getColoredBalls", () => {
    it("returns RED_BALL_COUNT red balls", () => {
      const reds = SnookerCalculator.getRedBalls();
      expect(reds).toHaveLength(RED_BALL_COUNT);
      expect(reds.every((b) => b.type === "red")).toBe(true);
    });

    it("returns six colored balls", () => {
      const colors = SnookerCalculator.getColoredBalls();
      expect(colors).toHaveLength(6);
      expect(colors.map((b) => b.type)).toEqual([
        "yellow",
        "green",
        "brown",
        "blue",
        "pink",
        "black",
      ]);
    });
  });

  describe("getAllBalls", () => {
    it("returns one entry per ball type (red + 6 colors)", () => {
      const balls = SnookerCalculator.getAllBalls();
      expect(balls).toHaveLength(7);
    });

    it("includes red and black with correct values", () => {
      const balls = SnookerCalculator.getAllBalls();
      expect(balls.find((b) => b.type === "red")).toMatchObject({
        value: 1,
        color: "#FF0000",
      });
      expect(balls.find((b) => b.type === "black")).toMatchObject({
        value: 7,
        color: "#000000",
      });
    });
  });

  describe("RED_BALL_COUNT", () => {
    it("is 15 per British snooker rules", () => {
      expect(RED_BALL_COUNT).toBe(15);
    });
  });
});
