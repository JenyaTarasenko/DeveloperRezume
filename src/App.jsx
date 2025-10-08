import { useState } from 'react'
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import DetailPage from './pages/DetailPage/DetailPage';
import HomePage from './pages/HomePage/HomePage';
import TestEnvTest from './components/TesENV/TestENV';
import RegistartionPage  from './pages/RegistrationPage/RegistrationPage';
import LoginPage from './pages/LoginPage/LoginPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

function App() {

  return (
    <>
        <Router>
          {/* для прокрутки всегда вверх страницы */}
          <ScrollToTop />
           {/* для прокрутки всегда вверх страницы */}

          <Routes>
            <Route path="/" element={<HomePage />} /> 
            <Route path="/projects/:slug" element={<DetailPage />} />
            <Route path="/register" element={<RegistartionPage />} />
            <Route path="/login" element={<LoginPage />} />
            {/* <Route path="/env-test" element={<EnvTest />} /> */}
            
            {/* Любой другой путь → NotFound */}

            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </Router>
    </>
  )
}

export default App
