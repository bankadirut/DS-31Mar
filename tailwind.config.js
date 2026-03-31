import { palette, semantic, fontFamily, fontSize, fontWeight, letterSpacing, spacing, borderRadius, boxShadow } from './tokens/index.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './.storybook/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily,
    fontSize,
    fontWeight,
    letterSpacing,
    spacing,
    borderRadius,
    boxShadow,
    extend: {
      colors: {
        red:     palette.red,
        neutral: palette.neutral,
        success: palette.success,
        warning: palette.warning,
        error:   palette.error,
        info:    palette.info,
        brand: {
          primary:         semantic['brand-primary'],
          'primary-hover': semantic['brand-primary-hover'],
          'primary-light': semantic['brand-primary-light'],
          accent:          semantic['brand-accent'],
        },
        bg: {
          default: semantic['bg-default'],
          subtle:  semantic['bg-subtle'],
          muted:   semantic['bg-muted'],
          inverse: semantic['bg-inverse'],
        },
        text: {
          default: semantic['text-default'],
          muted:   semantic['text-muted'],
          subtle:  semantic['text-subtle'],
          inverse: semantic['text-inverse'],
          brand:   semantic['text-brand'],
        },
        border: {
          default: semantic['border-default'],
          strong:  semantic['border-strong'],
          brand:   semantic['border-brand'],
        },
        state: {
          success: semantic['state-success'],
          warning: semantic['state-warning'],
          error:   semantic['state-error'],
          info:    semantic['state-info'],
        },
      },
    },
  },
  plugins: [],
};
