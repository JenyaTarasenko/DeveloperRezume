import { useState } from 'react'
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import DetailPage from './pages/DetailPage/DetailPage';
import HomePage from './pages/HomePage/HomePage';
import TestEnvTest from './components/TesENV/TestENV';


function App() {

  return (
    <>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} /> 
            <Route path="/projects/:slug" element={<DetailPage />} />
            {/* <Route path="/env-test" element={<EnvTest />} /> */}
            
            {/* Любой другой путь → NotFound */}

            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </Router>
    </>
  )
}

export default App
