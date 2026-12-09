const { defineConfig } = require("eslint/config")
const expoConfig = require("eslint-config-expo/flat")
const prettierConfig = require("eslint-config-prettier")
const simpleImportSort = require("eslint-plugin-simple-import-sort")

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ["dist/*", ".expo/*", "ios/*", "android/*"],
  },
  {
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^\\u0000"],
            ["^react$", "^react-native$", "^expo", "^@?\\w"],
            ["^@/"],
            ["^\\."],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
      "import/first": "error",
      "import/newline-after-import": "error",
      "import/no-duplicates": "error",
      "import/no-named-as-default-member": "off",
    },
  },
])
