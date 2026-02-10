// apps/digitalhooligan-web/eslint.config.mjs

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  // Override default ignores of eslint-config-next.
  globalIgnores([
    "**/.next/**",
    "**/node_modules/**",
    "**/.turbo/**",
    "**/.vercel/**",
    "**/dist/**",
    "**/out/**",
    "**/.data/**",
  ]),

  ...nextVitals,
  ...nextTs,

  // Route handlers often need flexible JSON payload typing. Limit this exemption
  // strictly to Next route files to avoid weakening lint elsewhere.
  {
    files: ["app/api/**/route.ts", "app/api/**/route.tsx"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },

  // Check for app boundary: marketing app must not import cockpit server/config internals.
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "../../radix-cockpit/lib/server/**",
                "../radix-cockpit/lib/server/**",
                "**/radix-cockpit/lib/server/**",
              ],
              message:
                "digitalhooligan-web must not import radix-cockpit server internals.",
            },
            {
              group: [
                "../../radix-cockpit/app/api/**",
                "../radix-cockpit/app/api/**",
                "**/radix-cockpit/app/api/**",
              ],
              message:
                "digitalhooligan-web must not import radix-cockpit API route code.",
            },
            {
              group: [
                "../../radix-cockpit/lib/config/featureFlags",
                "../radix-cockpit/lib/config/featureFlags",
                "**/radix-cockpit/lib/config/featureFlags",
              ],
              message:
                "digitalhooligan-web must not depend on radix-cockpit feature flag typings. Use a local helper or explicit re-export.",
            },
          ],
        },
      ],
    },
  },
]);
