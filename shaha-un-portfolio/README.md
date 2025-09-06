# Shaha United Nations Community Portfolio

A modern, responsive website for the Shaha United Nations Community Portfolio, showcasing their mission, initiatives, and global impact.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, elegant design with smooth animations and transitions
- **Interactive Elements**: Animated statistics, smooth scrolling, and interactive sections
- **Performance Optimized**: Fast loading times and optimized assets
- **SEO Friendly**: Properly structured HTML and semantic markup

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (Vanilla JS)
- Font Awesome Icons
- Google Fonts

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/shaha-un-portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd shaha-un-portfolio
   ```

3. Open `index.html` in your preferred browser.

## Project Structure

```
shaha-un-portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css     # Main stylesheet
├── js/
│   └── main.js       # JavaScript functionality
├── images/             # Image assets (add your images here)
└── README.md           # Project documentation
```

## Customization

### Colors

The color scheme can be easily customized by modifying the CSS variables in the `:root` selector in `css/styles.css`:

```css
:root {
    --navy: #0a2540;        /* Primary dark blue */
    --gold: #d4af37;         /* Accent gold */
    --charcoal: #333333;     /* Text color */
    --light-gray: #f5f7fa;   /* Light background */
    --white: #ffffff;        /* White */
}
```

### Fonts

The project uses Google Fonts (Playfair Display and Roboto). You can change these in the `head` section of `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Roboto:wght@300;400;500&display=swap" rel="stylesheet">
```

## Adding Content

### Adding a New Section

1. Add a new `<section>` element in `index.html` with a unique ID
2. Style the section in `css/styles.css`
3. Add any necessary JavaScript functionality in `js/main.js`

### Adding Images

Place all images in the `images/` directory and reference them in your HTML or CSS using relative paths.

## Browser Support

The website is tested and works on all modern browsers, including:

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Font Awesome](https://fontawesome.com/) for the icons
- [Google Fonts](https://fonts.google.com/) for the typography
- [Unsplash](https://unsplash.com/) for placeholder images (replace with actual images before production)
