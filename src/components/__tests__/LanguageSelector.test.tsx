import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";
import { LanguageSelector } from "../LanguageSelector";

const mockSetLanguage = jest.fn().mockResolvedValue(undefined);

jest.mock("../../context/SnookerContext", () => ({
  useSnooker: () => ({
    setLanguage: mockSetLanguage,
  }),
}));

describe("LanguageSelector", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders EN and PT buttons", () => {
    render(<LanguageSelector />);

    expect(screen.getByText("EN")).toBeTruthy();
    expect(screen.getByText("PT")).toBeTruthy();
  });

  it("changes language to Portuguese", async () => {
    render(<LanguageSelector />);

    fireEvent.press(screen.getByText("PT"));

    await waitFor(() => {
      expect(mockSetLanguage).toHaveBeenCalledWith("pt-PT");
    });
  });
});
