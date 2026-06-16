import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: 'var(--nexora-void)',
        surface: {
          DEFAULT: 'var(--nexora-surface)',
          2: 'var(--nexora-surface-2)',
        },
        border: {
          DEFAULT: 'var(--nexora-border)',
          glow: 'var(--nexora-border-glow)',
        },
        primary: {
          DEFAULT: 'var(--nexora-primary)',
          dim: 'var(--nexora-primary-dim)',
        },
        accent: 'var(--nexora-accent)',
        gold: 'var(--nexora-gold)',
        success: 'var(--nexora-success)',
        danger: 'var(--nexora-danger)',
        'text-1': 'var(--nexora-text-1)',
        'text-2': 'var(--nexora-text-2)',
        'text-3': 'var(--nexora-text-3)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-cairo)', 'system-ui', 'sans-serif'],
        cairo: ['var(--font-cairo)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '500' }],
        'display-lg': ['48px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '500' }],
        'heading-1': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '500' }],
        'heading-2': ['28px', { lineHeight: '1.25', fontWeight: '500' }],
        'heading-3': ['22px', { lineHeight: '1.3', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.7', fontWeight: '400' }],
        body: ['16px', { lineHeight: '1.7', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
