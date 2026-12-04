import { defineConfig } from "eslint/config";
import { fixupConfigRules, fixupPluginRules } from "@eslint/compat";
import _import from "eslint-plugin-import";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([{
    extends: fixupConfigRules(compat.extends("plugin:import/errors")),

    plugins: {
        import: fixupPluginRules(_import),
    },

    languageOptions: {
        ecmaVersion: 6,
        sourceType: "module",
    },

    rules: {
        "no-mixed-operators": ["error", {
            groups: [["&&", "||"]],
        }],
    },
}]);