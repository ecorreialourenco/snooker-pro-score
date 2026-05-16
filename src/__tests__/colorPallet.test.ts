import {
  BACKGROUND_COLOR,
  BORDER_COLOR,
  TEXT_COLOR,
} from "../colorPallet";

describe("colorPallet", () => {
  it("exports theme colors as hex strings", () => {
    const colors = [BACKGROUND_COLOR, BORDER_COLOR, TEXT_COLOR];

    colors.forEach((color) => {
      expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
    });
  });

  it("uses a dark green table background", () => {
    expect(BACKGROUND_COLOR).toBe("#0A2A12");
  });

  it("uses contrasting text and border colors", () => {
    expect(TEXT_COLOR).not.toBe(BACKGROUND_COLOR);
    expect(BORDER_COLOR).not.toBe(BACKGROUND_COLOR);
  });
});
