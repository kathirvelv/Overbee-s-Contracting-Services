import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LandClearingPage } from './pages/LandClearingPage';
import { DemolitionPage } from './pages/DemolitionPage';
import { BidRequestPage } from './pages/BidRequestPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/land-clearing" element={<LandClearingPage />} />
          <Route path="/demolition" element={<DemolitionPage />} />
          <Route path="/bid-request" element={<BidRequestPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
