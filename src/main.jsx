import React from 'react';
import ReactDOM from "react-dom/client"
import  ThemeProvider  from 'react-bootstrap/ThemeProvider'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.rtl.min.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <ThemeProvider dir='rtl' >
    <App />
  </ThemeProvider>
)
