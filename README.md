# React App with TypeScript

A modern, type-safe React application built with Vite, featuring TypeScript for enhanced developer experience and code reliability. This project demonstrates the integration of React components with strong typing, including both functional and class-based components.

## 🚀 Features

- **TypeScript Integration**: Full TypeScript support for type-safe development
- **Vite Build Tool**: Fast development server and optimized production builds
- **ESLint Configuration**: Code linting with React-specific rules
- **Hot Module Replacement (HMR)**: Instant updates during development
- **Component Examples**:
  - `Greeting` component: A functional component with typed props
  - `Counter` component: A class component with state management
- **Modern React**: Built with React 19 for the latest features and performance

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) package manager

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/React-App-with-TypeScript.git
   cd React-App-with-TypeScript
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🚀 Running the Application

### Development Server
Start the development server with hot reload:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Build for Production
Create an optimized production build:
```bash
npm run build
```

### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

### Linting
Run ESLint to check for code quality issues:
```bash
npm run lint
```

## 📁 Project Structure

```
React-App-with-TypeScript/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Counter.tsx     # Class component with state
│   │   └── Greeting.tsx    # Functional component with props
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── styles.css          # Global styles
├── eslint.config.js        # ESLint configuration
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tsconfig.app.json       # App-specific TypeScript config
├── tsconfig.node.json      # Node-specific TypeScript config
├── vite.config.ts          # Vite configuration
└── README.md               # Project documentation
```

## 🧩 Components

### Greeting Component
A simple functional component that displays a personalized greeting.

**Props:**
- `name` (string): The name to display in the greeting

**Usage:**
```tsx
<Greeting name="World" />
```

### Counter Component
A class-based component that maintains a count state and provides an increment button.

**Features:**
- State management with TypeScript types
- Click handler for incrementing the count

## 🛠️ Technologies Used

- **React 19**: Latest version of React with concurrent features
- **TypeScript**: Static type checking for JavaScript
- **Vite**: Next-generation frontend tooling
- **ESLint**: Code linting and formatting
- **SWC**: Fast TypeScript/JavaScript compiler

## 🔧 Configuration

### TypeScript
The project uses multiple TypeScript configurations:
- `tsconfig.json`: Base configuration
- `tsconfig.app.json`: Application-specific settings
- `tsconfig.node.json`: Node.js environment settings

### ESLint
ESLint is configured with:
- TypeScript support
- React-specific rules
- Type-aware linting for better error detection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or issues, please open an issue on the GitHub repository.

---

Built with ❤️ using React, TypeScript, and Vite.
