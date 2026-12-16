/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F4EF',
        'paper-elevated': '#FCFBF8',
        'paper-subtle': '#EDE9E0',
        ink: '#181715',
        'ink-secondary': '#4A4640',
        'ink-muted': '#767067',
        rule: '#DDD6CA',
        'rule-strong': '#C5BCB0',
        accent: '#B84A27',
        'accent-hover': '#963A1D',
        'accent-soft': '#F3E5DE',
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        editorial: '1120px',
      },
    },
  },
  plugins: [],
};
