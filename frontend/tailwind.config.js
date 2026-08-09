/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Source Serif 4', 'Georgia', 'serif'],
      },
      colors: {
        // App chrome — editorial "ink on paper"
        paper: '#f4f1ea',
        surface: '#ffffff',
        sand: '#efeade',
        ink: {
          DEFAULT: '#1c1a15',
          soft: '#413d34',
        },
        muted: '#847e70',
        line: '#e2ddd1',
        accent: {
          DEFAULT: '#b8492b',
          dark: '#9a3a20',
          soft: '#f2e7e0',
        },
        // `primary` remapped to the clay ramp so any legacy usages stay cohesive
        primary: {
          50: '#faf3ef',
          100: '#f3e2d8',
          200: '#e7c4b2',
          300: '#d89e83',
          400: '#c66f4d',
          500: '#b8492b',
          600: '#9f3c22',
          700: '#83301b',
          800: '#6a2817',
          900: '#571f13',
          950: '#300f09',
        },
        // `blue` remapped to clay — neutralises hardcoded blue in the editor chrome
        blue: {
          50: '#faf3ef',
          100: '#f3e2d8',
          200: '#e7c4b2',
          300: '#d89e83',
          400: '#c66f4d',
          500: '#b8492b',
          600: '#9f3c22',
          700: '#83301b',
          800: '#6a2817',
          900: '#571f13',
          950: '#300f09',
        },
        // `slate` / `gray` remapped to a warm stone ramp (removes the cool blue cast)
        slate: {
          25: '#fcfbf8',
          50: '#f7f5f0',
          75: '#f2efe8',
          100: '#efeae1',
          200: '#e2ddd1',
          300: '#cfc7b7',
          400: '#a8a091',
          500: '#857e6f',
          600: '#625c50',
          700: '#48433a',
          800: '#322e28',
          900: '#1f1c17',
          950: '#14120e',
        },
        gray: {
          50: '#f7f5f0',
          100: '#efeae1',
          200: '#e2ddd1',
          300: '#cfc7b7',
          400: '#a8a091',
          500: '#857e6f',
          600: '#625c50',
          700: '#48433a',
          800: '#322e28',
          900: '#1f1c17',
          950: '#14120e',
        },
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(28, 26, 21, 0.04), 0 8px 24px -12px rgba(28, 26, 21, 0.10)',
        'soft-lg': '0 2px 4px rgba(28, 26, 21, 0.05), 0 20px 48px -20px rgba(28, 26, 21, 0.16)',
        'inner-soft': 'inset 0 1px 2px 0 rgba(28, 26, 21, 0.03)',
        'glow': '0 0 20px rgba(184, 73, 43, 0.12)',
        'glow-lg': '0 0 40px rgba(184, 73, 43, 0.16)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
