import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { forest: '#174936', orange: '#e98545', cream: '#f7f5ef' } } }, plugins: [] };
export default config;
