import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "../../radix-cockpit/lib/server/**",
                "@/../radix-cockpit/lib/server/**",
                "../../radix-cockpit/app/api/**",
                "@/../radix-cockpit/app/api/**",
                "../../radix-cockpit/lib/config/**",
                "@/../radix-cockpit/lib/config/**",
              ],
              message:
                "dropsignal-web must not import radix-cockpit server/config internals. Use a local helper or an explicit re-export instead.",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
