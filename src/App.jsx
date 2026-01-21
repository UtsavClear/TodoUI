import { useState, useEffect } from 'react';
import './App.css';
import TodoPage from './pages/TodoPage';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="app-root">
      <TodoPage theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

export default App;
