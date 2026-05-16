import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import FloatingButton from "../FloatingButton";

describe("FloatingButton", () => {
  it("renders label and handles press", () => {
    const onPress = jest.fn();
    render(<FloatingButton text="+" onPress={onPress} />);

    fireEvent.press(screen.getByText("+"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
