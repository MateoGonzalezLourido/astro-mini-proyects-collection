/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {

	extend: {
		keyframes: {
			SliderCollage: {
				'0%, 20%': { marginLeft: '0px' },
				'25%, 45%': { marginLeft: '-775.56834698px' },
				'50%, 70%': { marginLeft: '-1590.56834698px' },
				'75%, 95%': { marginLeft: '-2425.56834698px' },
			}
		}
	},
	fontFamily: {
		Rather: ['Bricolage Grotesque,sans-serif'],
		Open_sans: ['Open sans,sans-serif'],
		poppins: ['poppins,sans-serif'],
		Inter_var: ["Inter var", 'ui-sans-serif', ' system-ui', '-apple-system', 'BlinkMacSystemFont', "Segoe UI", 'Roboto', "Helvetica Neue", 'Arial', "Noto Sans", 'sans-serif', "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", 'sans-serif'],
		Inclusive_sans: ['Inclusive Sans,sans-serif'],
	},
	textColor: {
		'white': '#ffffff',
		'alcibeche': '#f0f8ff',
		'graywhite': {
			100: '#f3f4f6',
			200: '#d9d9d9',
		},
		'slate': {
			100: '#f1f5f9',
			200: '#e2e8f0',
			300: '#cbd5e1',
			400: '#94a3b8',
			800: '#1e293b'
		},
	}
},
	plugins: [
		require('tailwindcss-animated')
	],
}