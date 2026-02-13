import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import OfferBanner from './components/OfferBanner';
import FeaturedDestinations from './components/FeaturedDestinations';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Payment from './pages/Payment';
import UserDashboard from './pages/UserDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import DestinationDetails from './pages/DestinationDetails';
import SearchResults from './pages/SearchResults';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import { useState } from 'react';
import './App.css';

function HomePage({ onBookClick, onSearchClick, searchQuery }) {
  return (
    <>
      <Hero onSearchClick={onSearchClick} />
      <OfferBanner />
      <FeaturedDestinations onBookClick={onBookClick} searchQuery={searchQuery} />
    </>
  );
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleBookClick = (destination) => {
    setSelectedDestination(destination);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDestination(null);
  };

  const handleSearch = (searchData) => {
    setSearchQuery(searchData.destination || '');
  };

  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onBookClick={handleBookClick}
                    onSearchClick={handleSearch}
                    searchQuery={searchQuery}
                  />
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/manager/dashboard"
                element={
                  <ProtectedRoute requireRole="manager">
                    <ManagerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requireRole="admin">
                    <ManagerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/destination/:id"
                element={<DestinationDetails onBookClick={handleBookClick} />}
              />
              <Route
                path="/search"
                element={<SearchResults onBookClick={handleBookClick} />}
              />
              <Route
                path="/payment"
                element={
                  <ProtectedRoute requireRole="manager">
                    <Payment />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
          <BookingModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            destination={selectedDestination}
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
