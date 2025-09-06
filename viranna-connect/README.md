# Viranna Connect - Modern Roblox Development Agency

A sleek, high-end one-page website for Viranna Connect, a modern Roblox development agency. The website features a black-and-white luxury aesthetic with smooth animations and a responsive design.

## Features

- **Modern Design**: Clean, minimal black-and-white theme with elegant typography
- **Fully Responsive**: Looks great on all devices, from mobile to desktop
- **Smooth Animations**: Subtle fade-in and scroll animations for a premium feel
- **Interactive Elements**: Hover effects, smooth scrolling, and a scroll-to-top button
- **Mobile-Friendly Navigation**: Hamburger menu for smaller screens
- **Optimized Performance**: Fast loading times and smooth scrolling

## Technologies Used

- HTML5
- CSS3 (with CSS Variables for theming)
- JavaScript (Vanilla JS for interactivity)
- Font Awesome Icons
- Google Fonts (Montserrat)

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (for local development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/viranna-connect.git
   cd viranna-connect
   ```

2. Open the project in your preferred code editor.

### Running Locally

You can use any local server to run the website. Here are a few options:

#### Option 1: Using Python's built-in server
```bash
# Python 3
python -m http.server 8000
```

#### Option 2: Using Node.js with http-server
```bash
# Install http-server globally if you don't have it
npm install -g http-server

# Run the server
http-server -p 8000
```

Then open your browser and navigate to `http://localhost:8000`.

## Project Structure

```
viranna-connect/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # JavaScript for interactivity
├── images/             # Directory for images (if any)
└── README.md           # This file
```

## Customization

### Colors

You can customize the color scheme by modifying the CSS variables in the `:root` selector at the top of the `css/styles.css` file:

```css
:root {
    --black: #000000;
    --white: #ffffff;
    --gray-100: #f5f5f5;
    --gray-200: #eeeeee;
    --gray-300: #e0e0e0;
    --gray-700: #616161;
    --gray-800: #424242;
    --gray-900: #212121;
    --transition: all 0.3s ease;
}
```

### Fonts

The website uses Google Fonts (Montserrat). You can change the font by updating the link in the `index.html` file and the corresponding `font-family` in the CSS.

## Browser Support

The website is tested and works on all modern browsers including:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For any inquiries or support, please contact [Your Email].

---

© 2025 Viranna Connect. All rights reserved.
