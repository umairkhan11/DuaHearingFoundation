/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // DUA Hearing Foundation palette (from logo)
          blue: "#1a66ab",        // primary blue
          blue600: "#136db9",
          blue700: "#0f6fba",

          red: "#d62828",         // accent red
          red600: "#b61f1f",

          // UI neutrals
          ink: "#212529",         // rich text on light
          paper: "#0b1020",       // page background (dark UI)
          surface: "#0d1426",     // cards/sections on dark

          // Backward-compatible aliases (keep existing class usage working)
          primary: "#1a66ab",
          primaryDark: "#136db9",
          accent: "#d62828",
          accentDark: "#b61f1f",
        },
      },

      // Shadows tuned for dark UI with blue/red glow
      boxShadow: {
        brand: "0 10px 30px -10px rgba(26, 102, 171, 0.35)", // blue glow
        soft: "0 8px 24px rgba(0,0,0,0.22)",
        accent: "0 10px 30px -12px rgba(214, 40, 40, 0.35)", // red glow
      },

      // Subtle red/blue hero wash & brand gradient
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, rgba(26,102,171,0.10), rgba(214,40,40,0.10))",
        hero:
          "radial-gradient(60% 60% at 70% 0%, rgba(26,102,171,0.22) 0%, rgba(214,40,40,0.16) 40%, transparent 70%)",
      },

      // Smooth micro-interactions
      transitionTimingFunction: {
        enter: "cubic-bezier(0.22, 1, 0.36, 1)", // easeOutQuint-ish
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
      },

      // Readability container
      maxWidth: {
        readable: "72ch",
      },

      // Accessible focus rings (red by default for visibility)
      ringColor: {
        brand: "#d62828",
      },

      // Animation map so you can call via class names
      keyframes: {
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 450ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [
    // Utility plugin for hover/focus helpers and buttons
    function ({ addComponents, theme }) {
      const brandBlue = theme("colors.brand.blue");
      const brandBlue600 = theme("colors.brand.blue600");
      const brandRed = theme("colors.brand.red");

      addComponents({
        /* Link underline-from-center */
        ".link-underline-hover": {
          position: "relative",
          color: brandBlue,
          transition: "color 250ms var(--tw-ease-enter)",
        },
        ".link-underline-hover:hover": {
          color: theme("colors.brand.blue700"),
        },
        ".link-underline-hover::after": {
          content: "''",
          position: "absolute",
          left: "50%",
          bottom: "-2px",
          width: "0",
          height: "2px",
          backgroundColor: brandRed,
          transform: "translateX(-50%)",
          transition:
            "width 250ms var(--tw-ease-enter), background-color 250ms var(--tw-ease-enter)",
        },
        ".link-underline-hover:hover::after, .link-underline-hover:focus-visible::after": {
          width: "100%",
        },

        /* Solid brand button (blue) */
        ".btn-brand": {
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          backgroundColor: brandBlue,
          color: "white",
          padding: "0.625rem 1rem",
          borderRadius: "0.5rem",
          boxShadow: theme("boxShadow.brand"),
          transition:
            "transform 250ms var(--tw-ease-enter), box-shadow 250ms var(--tw-ease-enter), background-color 250ms var(--tw-ease-enter)",
        },
        ".btn-brand:hover": {
          backgroundColor: brandBlue600,
          boxShadow: theme("boxShadow.accent"),
          transform: "translateY(-1px)",
        },
        ".btn-brand:active": {
          transform: "translateY(0)",
        },

        /* Outline brand button (blue) */
        ".btn-outline-brand": {
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          color: brandBlue,
          border: `1px solid ${brandBlue}`,
          padding: "0.6rem 1rem",
          borderRadius: "0.5rem",
          transition:
            "color 250ms var(--tw-ease-enter), background-color 250ms var(--tw-ease-enter), border-color 250ms var(--tw-ease-enter)",
        },
        ".btn-outline-brand:hover": {
          color: "white",
          backgroundColor: brandBlue,
          borderColor: brandBlue,
        },

        /* Accent (red) filled button — for Donate/Urgent CTAs */
        ".btn-accent": {
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          backgroundColor: brandRed,
          color: "white",
          padding: "0.625rem 1rem",
          borderRadius: "0.5rem",
          boxShadow: theme("boxShadow.accent"),
          transition:
            "transform 250ms var(--tw-ease-enter), filter 250ms var(--tw-ease-enter)",
        },
        ".btn-accent:hover": {
          filter: "brightness(1.05)",
          transform: "translateY(-1px)",
        },

        /* Focus ring helper */
        ".focus-ring": {
          outline: "none",
          boxShadow: `0 0 0 3px rgba(214, 40, 40, 0.35)`, // red ring
        },
      });
    },
  ],
};