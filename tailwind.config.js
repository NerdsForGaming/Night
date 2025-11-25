/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                hand: ['"Patrick Hand"', 'cursive'],
            },
            colors: {
                notion: {
                    black: '#37352F',
                    gray: '#9B9A97',
                    bg: '#FBFBFB',
                    yellow: '#FDECC8',
                    blue: '#E3F2FD',
                    red: '#FFEBEE',
                    green: '#E8F5E9',
                }
            }
        },
    },
    plugins: [],
}
