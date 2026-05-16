import React from "react";
import { render, screen } from "@testing-library/react-native";
import { FloatingPoints } from "../FloatingPoints";

describe("FloatingPoints", () => {
  it("shows positive points", () => {
    render(<FloatingPoints points={7} />);
    expect(screen.getByText("+7")).toBeTruthy();
  });

  it("shows foul label when isFoul is true", () => {
    render(<FloatingPoints points={4} isFoul />);
    expect(screen.getByText("game.foul")).toBeTruthy();
  });
});
