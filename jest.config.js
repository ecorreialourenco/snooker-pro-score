module.exports = {
  testEnvironment: "node",
  testMatch: ["**/__tests__/**/*.test.ts?(x)"],
  watchman: false,
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/index.ts",
    "!**/__tests__/**",
    "!src/test-utils/**",
  ],
  coverageThreshold: {
    global: {
      branches: 40,
      functions: 40,
      lines: 40,
      statements: 40,
    },
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^react-native$": "<rootDir>/src/test-utils/reactNativeMock.js",
  },
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": ["babel-jest", { configFile: "./.babelrc" }],
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
};
