import React from "react";
import { render, screen } from "@testing-library/react-native";
import PlayerStatCard from "../PlayerStatCard";

describe("PlayerStatCard", () => {
  it("renders title and value", () => {
    render(<PlayerStatCard title="Wins" value={5} />);

    expect(screen.getByText("Wins")).toBeTruthy();
    expect(screen.getByText("5")).toBeTruthy();
  });
});
