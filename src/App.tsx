import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EmotionProvider } from './contexts/EmotionContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import { Tools } from './pages/Tools';
import { Simulation } from './pages/Simulation';

export default function App() {
  return (
    <EmotionProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/simulation" element={<Simulation />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </EmotionProvider>
  );
}
