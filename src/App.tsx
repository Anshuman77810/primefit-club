/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Membership from './pages/Membership';
import Programs from './pages/Programs';
import Trainers from './pages/Trainers';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import Success from './pages/Success';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="bg-zinc-950 min-h-screen text-white flex flex-col justify-between selection:bg-cyan-400 selection:text-black">
          
          {/* Top navigation header */}
          <Header />

          {/* Core Routes mapping */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/trainers" element={<Trainers />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Auth endpoints */}
              <Route path="/login" element={<Auth />} />
              <Route path="/signup" element={<Auth />} />
              <Route path="/forgot-password" element={<Auth />} />

              {/* Secure client views */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />

              {/* Catch-all route wrapper */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Dynamic toast tracker container */}
          <ToastContainer />

          {/* Premium corporate footer */}
          <Footer />

        </div>
      </HashRouter>
    </AppProvider>
  );
}
