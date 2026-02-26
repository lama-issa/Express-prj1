import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default js.flatConfig({
  parser: "@typescript-eslint/parser",
  plugins: {
    "@typescript-eslint": tsPlugin,
  },
  rules: {
    "no-unused-vars": "warn",
    "@typescript-eslint/no-unused-vars": ["error"],
  },
});