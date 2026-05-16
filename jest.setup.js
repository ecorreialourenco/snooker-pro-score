require("@testing-library/jest-native/extend-expect");

const { configure } = require("@testing-library/react-native");

configure({
  hostComponentNames: {
    text: "Text",
    textInput: "TextInput",
    image: "Image",
    switch: "Switch",
    scrollView: "ScrollView",
    modal: "Modal",
  },
});

const { mockGoBack, mockNavigate } = require("./src/test-utils/navigationMocks");

const mockChangeLanguage = jest.fn().mockResolvedValue(undefined);

jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  clear: jest.fn(() => Promise.resolve()),
  getAllKeys: jest.fn(() => Promise.resolve([])),
  multiSet: jest.fn(() => Promise.resolve()),
  multiGet: jest.fn(() => Promise.resolve([])),
}));

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
  }),
  NavigationContainer: ({ children }) => children,
}));

jest.mock("@react-navigation/bottom-tabs", () => ({
  createBottomTabNavigator: () => ({
    Navigator: ({ children }) => children,
    Screen: jest.fn(),
  }),
}));

jest.mock("@react-navigation/native-stack", () => ({
  createNativeStackNavigator: () => ({
    Navigator: ({ children }) => children,
    Screen: jest.fn(),
  }),
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key, options) => {
      if (options?.name) {
        return `${key}:${options.name}`;
      }
      return key;
    },
    i18n: {
      language: "en-GB",
      changeLanguage: mockChangeLanguage,
      t: (key) => key,
    },
  }),
  initReactI18next: {
    type: "3rdParty",
    init: jest.fn(),
  },
}));

jest.mock("@expo/vector-icons", () => {
  const React = require("react");
  const { Text } = require("react-native");
  return {
    Ionicons: ({ name, testID }) =>
      React.createElement(Text, { testID: testID ?? `icon-${name}` }, name),
  };
});

jest.mock("expo-status-bar", () => ({
  StatusBar: () => null,
}));

jest.setTimeout(10000);

const originalConsoleError = console.error;
console.error = (...args) => {
  const message = args[0];
  if (
    typeof message === "string" &&
    message.includes("react-test-renderer is deprecated")
  ) {
    return;
  }
  originalConsoleError(...args);
};

beforeEach(() => {
  mockNavigate.mockClear();
  mockGoBack.mockClear();
  mockChangeLanguage.mockClear();
});
