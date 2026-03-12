import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import colors from './theme/colors.json';
import './styles/reset.css';
import './styles/theme.css';
import './styles/global.css';

const applyTheme = (tokens) => {
  const root = document.documentElement;

  Object.entries(tokens.colors).forEach(([name, value]) => {
    root.style.setProperty(`--color-${name}`, value);
  });

  Object.entries(tokens.radius).forEach(([name, value]) => {
    root.style.setProperty(`--radius-${name}`, value);
  });

  Object.entries(tokens.shadow).forEach(([name, value]) => {
    root.style.setProperty(`--shadow-${name}`, value);
  });
};

applyTheme(colors);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
