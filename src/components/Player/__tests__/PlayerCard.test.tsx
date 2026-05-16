import React from "react";
import { render, screen } from "@testing-library/react-native";
import PlayerCard from "../PlayerCard";

describe("PlayerCard", () => {
  it("renders name and score", () => {
    render(
      <PlayerCard name="Alice" score={42} isActive={false} />,
    );

    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("42")).toBeTruthy();
  });

  it("renders without name when undefined", () => {
    render(<PlayerCard name={undefined} score={0} isActive={false} />);
    expect(screen.getByText("0")).toBeTruthy();
  });
});
