import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import stylistic from "@stylistic/eslint-plugin";
import css from "@eslint/css";
import { tailwind4 } from "tailwind-csstree";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.css"],
    plugins: { css },
    extends: ["css/recommended"],
    language: "css/css",
    languageOptions: { customSyntax: tailwind4 },
  },
  {
    files: ["app/layout.tsx"],
    plugins: { "@stylistic": stylistic },
    rules: {
      "@stylistic/list-style": ["error", {
        overrides: {
          "()": "off",
          "[]": "off",
          "{}": "off",
          "<>": "off",
          ObjectExpression: { singleLine: { spacing: "always", maxItems: 1 } },
        },
      }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    "app/styles/vendor/**/*.css",
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
