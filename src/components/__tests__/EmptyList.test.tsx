import React from "react";
import { render, screen } from "@testing-library/react-native";
import EmptyList from "../EmptyList";

describe("EmptyList", () => {
  it("renders empty state copy", () => {
    render(<EmptyList />);

    expect(screen.getByText("players.noPlayers")).toBeTruthy();
    expect(screen.getByText("players.addFirstPlayer")).toBeTruthy();
  });
});
