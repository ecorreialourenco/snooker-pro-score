import { renderHook, act } from "@testing-library/react-native";
import { useSnooker } from "../../context/SnookerContext";
import { useLanguage } from "../useLanguage";

const mockChangeLanguage = jest.fn().mockResolvedValue(undefined);
const mockSetLanguage = jest.fn().mockResolvedValue(undefined);

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: "en-GB",
      changeLanguage: mockChangeLanguage,
      t: (key: string) => key,
    },
  }),
  initReactI18next: {
    type: "3rdParty",
    init: jest.fn(),
  },
}));

jest.mock("../../context/SnookerContext", () => ({
  useSnooker: jest.fn(),
}));

const mockUseSnooker = useSnooker as jest.MockedFunction<typeof useSnooker>;

describe("useLanguage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseSnooker.mockReturnValue({
      setLanguage: mockSetLanguage,
    } as ReturnType<typeof useSnooker>);
  });

  it("exposes current language and translation function", () => {
    const { result } = renderHook(() => useLanguage(), {
      detectHostComponentNames: false,
    });

    expect(result.current.currentLanguage).toBe("en-GB");
    expect(typeof result.current.t).toBe("function");
    expect(result.current.t("home.title")).toBe("home.title");
  });

  it("changes i18n language and persists via context", async () => {
    const { result } = renderHook(() => useLanguage(), {
      detectHostComponentNames: false,
    });

    await act(async () => {
      await result.current.changeLanguage("pt-PT");
    });

    expect(mockChangeLanguage).toHaveBeenCalledWith("pt-PT");
    expect(mockSetLanguage).toHaveBeenCalledWith("pt-PT");
  });

  it("still changes i18n when context has no setLanguage", async () => {
    mockUseSnooker.mockReturnValue({} as ReturnType<typeof useSnooker>);

    const { result } = renderHook(() => useLanguage(), {
      detectHostComponentNames: false,
    });

    await act(async () => {
      await result.current.changeLanguage("pt-PT");
    });

    expect(mockChangeLanguage).toHaveBeenCalledWith("pt-PT");
    expect(mockSetLanguage).not.toHaveBeenCalled();
  });
});
