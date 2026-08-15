import js from "./node_modules/.pnpm/@eslint+js@9.39.5/node_modules/@eslint/js/src/index.js";
import nextPlugin from "./node_modules/.pnpm/@next+eslint-plugin-next@15.5.22/node_modules/@next/eslint-plugin-next/dist/index.js";
import tsPlugin from "./node_modules/.pnpm/@typescript-eslint+eslint-p_2769aed7e71c803200b0a3494184ea07/node_modules/@typescript-eslint/eslint-plugin/dist/index.js";
import tsParser from "./node_modules/.pnpm/@typescript-eslint+parser@8_0e45e4d7fb6042b75f575012a862826a/node_modules/@typescript-eslint/parser/dist/index.js";
import reactHooks from "./node_modules/.pnpm/eslint-plugin-react-hooks@5_4881f8d12ef12f06185cd2c1dbd92876/node_modules/eslint-plugin-react-hooks/index.js";

export default [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "public/sw.js",
      "supabase/**",
      "next-env.d.ts"
    ]
  },
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        React: "readonly",
        JSX: "readonly",
        RequestInit: "readonly",
        Response: "readonly",
        FormData: "readonly",
        File: "readonly",
        Blob: "readonly",
        process: "readonly",
        fetch: "readonly",
        crypto: "readonly",
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        createImageBitmap: "readonly",
        require: "readonly",
        URL: "readonly",
        URLSearchParams: "readonly",
        HTMLButtonElement: "readonly",
        HTMLDivElement: "readonly",
        HTMLFormElement: "readonly",
        HTMLHeadingElement: "readonly",
        HTMLInputElement: "readonly",
        HTMLLabelElement: "readonly",
        HTMLParagraphElement: "readonly",
        HTMLSelectElement: "readonly",
        HTMLTableCellElement: "readonly",
        HTMLTableElement: "readonly",
        HTMLTableRowElement: "readonly",
        HTMLTableSectionElement: "readonly",
        HTMLTextAreaElement: "readonly",
        KeyboardEvent: "readonly",
        SVGSVGElement: "readonly"
      }
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@next/next": nextPlugin,
      "react-hooks": reactHooks
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      ...reactHooks.configs.recommended.rules,
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }],
      "@typescript-eslint/no-explicit-any": "off",
      "@next/next/no-html-link-for-pages": "off"
    }
  },
  {
    files: ["tailwind.config.ts"],
    rules: {
      "@typescript-eslint/no-require-imports": "off"
    }
  }
];
