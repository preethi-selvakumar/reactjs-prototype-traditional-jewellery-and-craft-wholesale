import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RegistrationPage from './pages/RegistrationPage';
import Contact from './pages/ContactUs';
import Bridal from './pages/Bride';
import NewArrivals from './pages/NewArrivals';
import Craft from './pages/Craft';
import Cart from './pages/Cart';
import Necklace from './pages/Necklace';
import Rings from './pages/Rings';
import Bangles from './pages/Bangles';
import Payment from './pages/Payment';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProductDetails from './pages/ProductDetailsPage';
import Categories from './pages/Categories';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/bridal" element={<Bridal />} />
        <Route path="/new-arrivals" element={<NewArrivals />} />
        <Route path="/craft" element={<Craft />} />
        <Route path="/categories/craft" element={<Craft />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/categories/necklace" element={<Necklace />} />
        <Route path="/categories/finger-ring" element={<Rings />} />
        <Route path="/categories/bangles" element={<Bangles />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
      </Routes>
    </Router>
  );
}

export default App;