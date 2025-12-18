/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				'obsidian': '#0A0A0C',
				'charcoal': '#1A1A1F',
				'silver': '#C0C0C0',
				'platinum': '#E5E4E2',
				'gold-accent': '#D4AF37',
				'pearl': '#F8F6F3',
				'smoke': '#2A2A30'
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				serif: ['Playfair Display', 'Georgia', 'serif']
			},
			boxShadow: {
				aura: '0 25px 60px rgba(15,23,42,0.24)',
				glow: '0 20px 60px rgba(0,0,0,0.35)'
			}
		}
	},
	plugins: []
};
