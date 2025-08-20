import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs}"],
        plugins: { js },
        extends: ["js/recommended"],
        languageOptions: { globals: globals.node },
        rules: {
            semi: ["error", "always"],
            indent: ["error", 4],
            "space-infix-ops": "error",
            "keyword-spacing": ["error", { "before": true, "after": true }],
            "space-before-function-paren": ["error", "never"],
            "object-curly-spacing": ["error", "always"]
        }
    },
    { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
]);
