/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./index.html", "./js/**/*.js"],
    theme: {
        extend: {
            colors: {
                primary: "#1e3a8a", // tmavě modrá
                secondary: "#3b82f6", // světle modrá
                accent: "#f59e0b", // oranžová
                dark: "#1f2937", // tmavě šedá
            },
        },
    },
};
