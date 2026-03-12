import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import InfrastructurePage from './pages/InfrastructurePage';
import IndustriesPage from './pages/IndustriesPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import siteData from './data/siteData.json';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header content={siteData.header} brand={siteData.brand} />
      <main id="top">
        <Routes>
          <Route path="/" element={<HomePage content={siteData.home} products={siteData.products} />} />
          <Route path="/about" element={<AboutPage content={siteData.about} />} />
          <Route path="/products" element={<ProductsPage products={siteData.products} />} />
          <Route path="/products/:id" element={<ProductDetailPage products={siteData.products} />} />
          <Route path="/infrastructure" element={<InfrastructurePage content={siteData.infrastructure} />} />
          <Route path="/industries" element={<IndustriesPage content={siteData.industriesPage} />} />
          <Route path="/blog" element={<BlogPage content={siteData.blog} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer content={siteData.footer} brand={siteData.brand} />
    </>
  );
}

export default App;
