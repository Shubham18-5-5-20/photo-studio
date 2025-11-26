/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#D4AF37", // Warm Gold
                secondary: "#121212", // Deep Charcoal
                surface: "#1E1E1E", // Slightly lighter dark
                text: "#F5F5F5", // Off-white
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Lato"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
