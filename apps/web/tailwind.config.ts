// RIFT: Autonomous AI Software Agent Governance & Incident Investigation Platform
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        rift: {
          // Editorial Warm Canvas & Paper Palette (Reference: https://kugpune.vercel.app)
          base: '#F4F0EC',
          surface: '#FFFFFF',
          elevated: '#EBE6E0',
          highlight: '#ECE7E1',
          card: '#FFFFFF',
          border: '#E2DDD6',
          'border-light': '#EBE6E0',
          'border-strong': '#C8C2B8',

          // Typography Inks
          text: '#252122',
          muted: '#5A5553',
          subtle: '#78716C',

          // Dark Contrast Card Surfaces (Warm Espresso)
          dark: '#252122',
          'dark-elevated': '#1F1C1B',
          'dark-border': 'rgba(255, 255, 255, 0.12)',
          'dark-text': '#F4F0EC',
          'dark-muted': '#D4CFC9',

          // Signature Accent: Electric Violet from KUG Pune
          accent: '#7F52FF',
          'accent-hover': '#6C3EF8',
          'accent-subtle': '#7F52FF14',
          'accent-border': '#7F52FF40',

          // Editorial Warm Amber / Orange Accent
          orange: '#FF6E00',
          'orange-subtle': '#FF6E0018',
          'orange-border': '#FF6E0038',

          // Semantic Statuses (Quiet, Calibrated Craft)
          critical: '#DC2626',
          'critical-subtle': '#FEF2F2',
          'critical-border': '#FECACA',
          warning: '#D97706',
          'warning-subtle': '#FFFBEB',
          'warning-border': '#FDE68A',
          hypothesis: '#7F52FF',
          'hypothesis-subtle': '#7F52FF12',
          'hypothesis-border': '#7F52FF38',
          success: '#10B981',
          'success-subtle': '#ECFDF5',
          'success-border': '#A7F3D0',
          info: '#6366F1',
          'info-subtle': '#EEF2FF',
          'info-border': '#C7D2FE',
          dusk: '#5A5553',
        },
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(37, 33, 34, 0.04)',
        'card': '0 4px 20px -2px rgba(37, 33, 34, 0.04), 0 1px 3px 0 rgba(37, 33, 34, 0.02)',
        'card-hover': '0 12px 30px -4px rgba(37, 33, 34, 0.08), 0 4px 10px -2px rgba(37, 33, 34, 0.03)',
        'modal': '0 20px 40px -10px rgba(37, 33, 34, 0.15), 0 8px 16px -6px rgba(37, 33, 34, 0.08)',
        'float': '0 4px 20px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'pill': '9999px',
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
