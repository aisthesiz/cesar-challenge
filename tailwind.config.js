export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-sans)"],
            },
            colors: {
                primary: "rgb(var(--color-primary) / <alpha-value>)",
                secondary: "rgb(var(--color-secondary) / <alpha-value>)",
                danger: "rgb(var(--color-danger) / <alpha-value>)",
                border: "rgb(var(--color-border) / <alpha-value>)",
                outline: "rgb(var(--color-outline) / <alpha-value>)",
                fg: "rgb(var(--color-fg) / <alpha-value>)",
                "fg-muted": "rgb(var(--color-fg-muted) / <alpha-value>)",
                bg: "rgb(var(--color-bg) / <alpha-value>)",
            },
            backgroundImage: {
                "primary-gradient": "var(--gradient-acme-primary)",
            },
            borderRadius: {
                sm: "var(--radius-sm)",
                md: "var(--radius-md)",
            },
            keyframes: {
                "overlay-in": {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
                "overlay-out": {
                    from: { opacity: "1" },
                    to: { opacity: "0" },
                },
                "sheet-in": {
                    from: { transform: "translateX(110%)" },
                    to: { transform: "translateX(0)" },
                },
                "sheet-out": {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(110%)" },
                },
            },
            animation: {
                "overlay-in": "overlay-in 160ms ease-out",
                "overlay-out": "overlay-out 140ms ease-in",
                "sheet-in": "sheet-in 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                "sheet-out": "sheet-out 220ms cubic-bezier(0.16, 1, 0.3, 1)",
            },
        },
    },
    plugins: [],
};
