# Multi-Theme Switcher App

A React TypeScript application demonstrating advanced theming capabilities with three distinct themes, responsive design, and modern web development practices.

## 🎨 Features

- **Three Distinct Themes**: Each theme completely transforms the layout, typography, spacing, and styling

  - **Theme 1 (Minimalist)**: Light background, clean sans-serif fonts, default layout
  - **Theme 2 (Dark Sidebar)**: Dark mode with sidebar navigation, elegant serif fonts
  - **Theme 3 (Colorful Cards)**: Vibrant colors, playful fonts, card-based grid layout

- **Dynamic Theme Switching**: Real-time theme changes with smooth transitions
- **Theme Persistence**: Theme choice saved in localStorage
- **Responsive Design**: Optimized for all device sizes
- **React Router**: Multi-page navigation (Home, About, Contact)
- **API Integration**: Real-time product data from Fake Store API
- **TypeScript**: Full type safety throughout the application
- **CSS Modules**: Component-scoped styling
- **Security Features**: Input sanitization, secure API handling
- **Accessibility**: ARIA labels, keyboard navigation, focus management

## 🚀 Tech Stack

- **React 19** - Latest UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **CSS Modules** - Scoped component styling
- **Context API** - Global state management
- **react-error-boundary** - Modern error boundary handling
- **Fake Store API** - External data source

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd multi-theme-switcher-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ErrorBoundary/   # Error boundary wrapper component
│   ├── Header/          # Navigation header with theme switcher
│   ├── Layout/          # Main layout wrapper
│   ├── OptimizedImage/  # Optimized image loading component
│   └── ProductCard/     # Product display component
├── contexts/            # React Context providers
│   └── ThemeContext.tsx # Theme management context
├── data/                # Static data and mock data
│   └── mockProducts.ts  # Fallback product data
├── hooks/               # Custom React hooks
│   ├── useTheme.ts     # Theme context hook
│   └── useApi.ts       # API data fetching hooks
├── pages/              # Page components
│   ├── Home/           # Home page with products
│   ├── About/          # About page with project info
│   └── Contact/        # Contact form page
├── types/              # TypeScript type definitions
│   ├── theme.ts        # Theme configuration types
│   └── api.ts          # API response types
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and CSS variables
```

## 🎯 Theme System

The application uses a sophisticated theme system with:

- **CSS Custom Properties**: Dynamic theme variables
- **TypeScript Interfaces**: Type-safe theme definitions
- **Context API**: Global theme state management
- **localStorage**: Theme persistence across sessions
- **Google Fonts**: Dynamic font loading based on theme
- **Layout Variants**: Different structural layouts per theme

### Theme Configurations

Each theme includes:

- Color palette (8 semantic colors)
- Typography system (3 font families)
- Spacing scale (5 sizes)
- Layout type (default, sidebar, grid)
- Animation preferences

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 API Integration

The app integrates with the [Fake Store API](https://fakestoreapi.com/) to demonstrate:

- Asynchronous data fetching
- Loading states
- Error handling
- Data sanitization and validation
- Security best practices
- **Graceful fallback**: If the external API is unavailable, the app seamlessly falls back to high-quality mock data

## 🔒 Security Features

- Input sanitization for form data
- API response validation
- XSS protection headers
- Content Security Policy
- Secure localStorage usage
- Request timeouts and error handling

## 📱 Responsive Design

The application is fully responsive with:

- Mobile-first design approach
- Flexible grid layouts
- Adaptive typography
- Touch-friendly interfaces
- Cross-device compatibility

## 🎭 Accessibility

Accessibility features include:

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- High contrast support

## 🚀 Deployment

The application can be deployed to various platforms:

### Vercel (Recommended)

```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify

```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

## 👨‍💻 Developer Information

**Developer**: Yash Golani  
**Project Type**: Technical Assessment  
**Framework**: React with TypeScript  
**Build Tool**: Vite

## 📄 License

This project is created for educational and assessment purposes.

## 🤝 Contributing

This is a technical assessment project. For questions or feedback, please use the contact form within the application.

---

_Built with ❤️ using React, TypeScript, and modern web technologies._
