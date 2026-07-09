/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tono principal: ámbar/caramelo — color del queso artesanal
        cream: {
          50:  '#FAF6EF',
          100: '#F5EDDA',
          200: '#EDD9B0',
          300: '#E0C07E',
          400: '#D4A850',
          500: '#C89030',
          600: '#B8781E',  // botones, acentos principales
          700: '#9A6218',
          800: '#7A4C10',
          900: '#5C380A',
        },
        // Tono secundario: salvia/hierba — natural, campo, artesanal
        sage: {
          50:  '#F2F5EF',
          100: '#E4EDDF',
          200: '#C8DBBF',
          300: '#A8C49E',
          400: '#84A87E',
          500: '#6B8C5A',
          600: '#5A7548',  // badges, elementos secundarios
          700: '#496038',
          800: '#384C2C',
          900: '#283820',
        },
        // Acento rojo-terracota para notificaciones/urgencia
        rose: {
          400: '#E07055',
          500: '#C85840',
          600: '#A84028',
        },
      },
    },
  },
  plugins: [],
}
