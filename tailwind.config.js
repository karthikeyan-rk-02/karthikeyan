tailwind.config = {
    content: ["./**/*.{html,js}"],
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: {
          elmsSans: 'Elms Sans',
          brand: 'Black Ops One',
          sue: 'Sue Ellen Francisco',
        },
        keyframes: {
          shutterUp: {
            '0': {transform: 'translateY(0)'},
            '100%': {transform: 'translateY(-100%)'},
          },
        },
        animation: {
          shutter: 'shutterUp 4s cubic-bezier(0.65, 0, 0.35, 1) forwards',
        },
        dropShadow: {
          'glow': [
            '0 0 20px rgba(255, 255, 255, 0.35)',
            '0 0 65px rgba(255, 255, 255, 0.2)'
          ]
        }
      },
    },
    plugins: [],
}