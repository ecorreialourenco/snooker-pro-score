import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import HomeScreen from "../HomeScreen";
import { mockNavigate } from "../../test-utils/navigationMocks";

jest.mock("../../context/SnookerContext", () => ({
  useSnooker: () => ({
    setLanguage: jest.fn().mockResolvedValue(undefined),
  }),
}));

describe("HomeScreen", () => {
  it("renders home content", () => {
    render(<HomeScreen />);

    expect(screen.getByText("home.title")).toBeTruthy();
    expect(screen.getByText("home.subtitle")).toBeTruthy();
    expect(screen.getByText("home.description")).toBeTruthy();
    expect(screen.getByText("home.letsPlay")).toBeTruthy();
  });

  it("navigates to players when lets play is pressed", () => {
    render(<HomeScreen />);

    fireEvent.press(screen.getByText("home.letsPlay"));
    expect(mockNavigate).toHaveBeenCalledWith("MainApp", { screen: "Players" });
  });
});
