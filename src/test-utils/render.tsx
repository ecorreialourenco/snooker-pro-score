import React, { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react-native";
import { SnookerProvider } from "../context/SnookerContext";

type WrapperProps = { children: React.ReactNode };

export const AllProviders = ({ children }: WrapperProps) => (
  <SnookerProvider>{children}</SnookerProvider>
);

export const renderWithProviders = (
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) => render(ui, { wrapper: AllProviders, ...options });
