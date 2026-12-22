import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig([{
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.node,
      ...globals.amd,
    },

    ecmaVersion: 3,
    sourceType: "commonjs",
  },
}, {
  files: ["modules/**/*"],
  languageOptions: {
    ecmaVersion: 6,
    sourceType: "module",
  },
  rules: {
    "no-mixed-operators": ["error", {
      // ExtendScript wrongly gives equal precedence to && and ||. #2949
      groups: [["&&", "||"]]
    }]
  }
}]);
