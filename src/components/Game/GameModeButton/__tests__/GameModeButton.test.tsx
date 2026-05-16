import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import GameModeButton from "../GameModeButton";

describe("GameModeButton", () => {
  it("renders title and description", () => {
    render(
      <GameModeButton
        title="Normal"
        description="Classic rules"
        onPress={jest.fn()}
      />,
    );

    expect(screen.getByText("Normal")).toBeTruthy();
    expect(screen.getByText("Classic rules")).toBeTruthy();
    expect(screen.getByTestId("icon-play-circle-outline")).toBeTruthy();
  });

  it("calls onPress when tapped", () => {
    const onPress = jest.fn();
    render(
      <GameModeButton
        title="Timed"
        description="Clock running"
        onPress={onPress}
      />,
    );

    fireEvent.press(screen.getByText("Timed"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
