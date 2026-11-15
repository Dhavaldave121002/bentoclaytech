import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingActions from './components/FloatingActions';
import PageSEO from './components/PageSEO';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import WhyUsPage from './pages/WhyUsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import FAQPage from './pages/FAQPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import VideoHubPage from './pages/VideoHubPage';
import VideoWatchPage from './pages/VideoWatchPage';
import NotFoundPage from './pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <>
      <PageSEO />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/customize" element={<Navigate to="/products/premium-325-attapulgite-powder#customizer-section" replace />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/terms-conditions" element={<TermsConditionsPage />} />
        <Route path="/videos" element={<VideoHubPage />} />
        <Route path="/videos/:slug" element={<VideoWatchPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <FloatingActions />
    </>
  );
}
