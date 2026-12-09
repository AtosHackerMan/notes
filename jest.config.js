module.exports = {
  preset: "jest-expo",
  testTimeout: 20000,
  setupFiles: ["<rootDir>/test/setup-env.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/ios/", "/android/"],
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/**/index.ts", "!src/theme/**", "!src/types/**"],
}
