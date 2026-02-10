import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        base: '#070b16',
        panel: '#0d1326',
        panelMuted: '#111a34',
        accent: '#6b5cff',
        accentSoft: '#4f46e5',
        line: '#1f2a4a'
      },
      boxShadow: {
        glow: '0 0 40px rgba(107, 92, 255, 0.18)',
        card: '0 15px 45px rgba(3, 6, 18, 0.7)'
      },
      backgroundImage: {
        'radial-layers':
          'radial-gradient(circle at 15% 15%, rgba(79,70,229,0.20) 0%, transparent 35%), radial-gradient(circle at 85% 0%, rgba(107,92,255,0.15) 0%, transparent 40%), linear-gradient(135deg, #060912 0%, #070b16 50%, #090f1f 100%)'
      }
    }
  },
  plugins: []
};

export default config;
