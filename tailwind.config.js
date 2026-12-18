/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        codec: {
          black: 'var(--bg-void)',
          void: 'var(--bg-void)',
          panel: 'var(--bg-panel)',
          panel2: 'var(--bg-panel-2)',
          line: 'var(--border-line)',
          dimline: 'var(--border-dim)',
          green: 'var(--accent-green)',
          bright: 'var(--ink-bright)',
          mid: 'var(--accent-mid)',
          dim: 'var(--accent-dim)',
          faint: 'var(--bg-faint)',
          amber: 'var(--sem-yellow)',
          red: 'var(--sem-red)',
          blue: 'var(--sem-blue)',
        },
      },
      fontFamily: {
        codec: ['"Share Tech Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'codec-glow': '0 0 8px var(--glow-soft), 0 0 24px var(--glow-ambient)',
        'codec-panel': 'var(--panel-shadow)',
      },
      keyframes: {
        blink: { '0%,60%': { opacity: '1' }, '61%,100%': { opacity: '0' } },
        signalpulse: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.28' } },
        bootin: { '0%': { opacity: '0', transform: 'translateY(4px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        signalpulse: 'signalpulse 1.6s ease-in-out infinite',
        bootin: 'bootin 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
