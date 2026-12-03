import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        columbia: {
          50: '#faf7ff',
          100: '#f1eafe',
          200: '#e4d7fb',
          300: '#cdb5f4',
          400: '#b191e8',
          500: '#946bd9',
          600: '#7950bd',
          700: '#643da0',
          800: '#523383',
          900: '#442c6a',
        },
      },
    },
  },
  plugins: [],
};

export default config;
