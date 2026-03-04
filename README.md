# User Directory React App

A modern, responsive React application that displays users from the JSONPlaceholder API with a clean and professional UI.

## Features

✨ **Modern UI** - Built with Tailwind CSS for a professional, dark-themed design
📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
🔍 **Search Functionality** - Filter users by name, email, or company
⚡ **Loading States** - Animated skeleton loaders while fetching data
🚨 **Error Handling** - Graceful error state with retry functionality
🎣 **React Hooks** - Uses modern hooks (useState, useEffect)
📊 **User Cards** - Rich user information with contact details and location

## Project Structure

```
project/
├── src/
│   ├── App.jsx          # Main component with all functionality
│   ├── App.css          # Tailwind CSS configuration
│   ├── index.css        # Global styles with Tailwind directives
│   ├── main.jsx         # Entry point
│   └── assets/          # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
└── vite.config.js       # Vite configuration
```

## Installation & Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

3. **Build for production:**
```bash
npm run build
```

## How It Works

### Data Fetching
- Fetches user data from `https://jsonplaceholder.typicode.com/users`
- Uses `useEffect` hook for API calls
- Handles async operations with proper error handling

### State Management
- `users` - Array of user objects
- `loading` - Loading state during API call
- `error` - Error message if fetch fails
- `searchTerm` - Search input value

### Features

**Loading State**
- Shows skeleton loaders (animated placeholder cards) while fetching
- Provides visual feedback that data is being loaded

**Error Handling**
- Catches and displays API errors
- Provides a retry button to fetch data again
- Console logs errors for debugging

**Search & Filter**
- Filters users by:
  - Name
  - Email
  - Company name
- Real-time filtering as you type

**User Cards Display**
- Avatar with user's initial
- Name and username
- Email (mailto link)
- Phone number (tel link)
- Website (external link)
- Company name
- Location (city, zip code)
- Geo coordinates

**Responsive Design**
- Mobile: 1 column grid
- Tablet: 2 column grid
- Desktop: 3 column grid
- Touch-friendly spacing and font sizes

## Code Quality

- ✅ Clean, readable code with semantic HTML
- ✅ Proper error handling and edge cases
- ✅ Responsive design patterns
- ✅ Accessibility-friendly links
- ✅ Performance-optimized with CSS transitions

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript

## License

MIT - Feel free to use this project for learning and development!
