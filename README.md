# Databricks Practice Test Application

A comprehensive React-based practice test application for the Databricks Data Engineer Associate certification exam, built with modern development practices and TypeScript.

## Features

- **Multiple Practice Tests**: 4 full practice tests with 50 questions each
- **Domain-Specific Study Mode**: Focus on specific exam domains for targeted learning
- **Interactive Question Interface**: Flag questions, track progress, and get immediate feedback
- **Modern Architecture**: Built with React 18, TypeScript, and Tailwind CSS
- **API Integration**: Fetches questions from external API with offline fallback
- **Caching System**: Efficient question caching using sessionStorage
- **Responsive Design**: Works on desktop and mobile devices
- **Error Boundaries**: Graceful error handling throughout the application

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Context API** for state management
- **Custom Hooks** for business logic
- **Lucide React** for icons

## Project Structure

```
src/
├── components/          # React components
│   ├── common/         # Reusable components
│   ├── test/           # Test-specific components
│   └── study/          # Study mode components
├── contexts/           # React context providers
├── hooks/              # Custom React hooks
├── services/           # API and business logic
├── types/              # TypeScript type definitions
├── styles/             # CSS and styling
└── utils/              # Utility functions
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## Key Components

### State Management
- **TestContext**: Global application state using React Context
- **Custom Hooks**: Encapsulated business logic for test actions

### Services
- **QuestionService**: Handles API calls, caching, and data transformation
- **Constants**: Configuration and static data

### Components
- **Modular Architecture**: Each feature is broken down into focused components
- **Error Boundaries**: Comprehensive error handling
- **Loading States**: User-friendly loading indicators

## API Integration

The application fetches questions from an external JSONBin API and includes:
- Automatic fallback to cached data
- Offline question bank for development
- Transform raw Q&A data into multiple-choice format

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable styled components
- **Consistent Design**: Maintains the original retro aesthetic
- **Responsive**: Mobile-first responsive design

## License

This project is for educational purposes.