import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        setInterval: "readonly",
        clearInterval: "readonly",
        console: "readonly",
        process: "readonly",
        navigator: "readonly",
        URL: "readonly",
        fetch: "readonly",
        MutationObserver: "readonly",
        IntersectionObserver: "readonly",
        Promise: "readonly",
        __dirname: "readonly",
        module: "readonly"
      }
    },
    rules: {
      "no-unused-vars": ["warn", { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }],
      "no-undef": "error"
    }
  },
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "vite.config.js",
      ".next/**",
      ".vercel/**",
      "build/**",
      "out/**"
    ]
  }
];
