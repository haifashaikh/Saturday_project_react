# Modern Product Landing Page

A responsive, modern product landing page built with React, Vite, and Tailwind CSS.

## Features

- ✨ Hero section with call-to-action buttons
- 🎯 Reusable feature card components
- 📱 Fully responsive design (mobile & desktop)
- 🎨 Beautiful hover effects and animations
- ⚡ Built with Vite for fast development
- 🎨 Styled with Tailwind CSS

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Hero section component
│   └── FeatureCard.jsx   # Reusable feature card component
├── App.jsx               # Main application component
├── main.jsx              # Application entry point
└── index.css             # Global styles with Tailwind
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processor
- **Autoprefixer** - Vendor prefix automation

## Features Implemented

### ✅ Functional Requirements
- Hero section with heading and CTA buttons
- 3 feature cards with reusable FeatureCard component
- Proper alignment and spacing using Tailwind grid
- Hover effects on buttons (scale + color transition) and cards (shadow + scale)
- Responsive design with Tailwind's responsive classes (sm:, md:)

### ✅ Technical Requirements
- React with functional components
- Vite as the build tool
- Tailwind CSS for styling
- Proper folder structure (`src/components/`, `src/main.jsx`)

## Customization

- Edit `src/App.jsx` to modify features or sections
- Update colors in `tailwind.config.js` for theming
- Modify components in `src/components/` directory

## License

MIT
