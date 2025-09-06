/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          dark: '#202225',
          gray: '#2f3136',
          lightGray: '#36393f',
          lighterGray: '#b9bbbe',
          blue: '#5865f2',
          hoverBlue: '#4752c4',
          green: '#3ba55c',
          inputBg: '#40444b',
          inputBorder: '#202225',
          placeholder: '#72767d',
          sidebarText: '#8e9297',
          text: '#dcddde',
          hoverGray: '#3a3d44',
          border: '#202225',
        },
      },
    },
  },
  plugins: [],
}
