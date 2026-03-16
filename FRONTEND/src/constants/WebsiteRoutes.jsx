// WebsiteRoutes.jsx
import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

// Importing all pages
import Home from "../roles/website/pages/Home";
import About from "../roles/website/pages/About";
import Contact from "../roles/website/pages/Contact";
import Shop from "../roles/website/pages/Shop";
import ShopGrid from "../roles/website/pages/ShopGrid";
import Cart from "../roles/website/pages/Cart";
import Checkout from "../roles/website/pages/Checkout";
import ProductTracking from "../roles/website/pages/ProductTracking";
import ProductOrdersList from "../roles/website/pages/ProductOrdersList";
import Blog from "../roles/website/pages/Blog";
import LoginRegister from "../roles/website/pages/LoginRegister";
import { CartProvider } from "../roles/website/context/CartContext"; // adjust path as needed

const WebsiteRoutes = () => {
    const [userInfo, setUserInfo] = useState(null);
    const navigate = useNavigate();

    // Restore user from session on initial load
    useEffect(() => {
        try {
            const storedUser = sessionStorage.getItem("WebUser");
            if (storedUser) {
                setUserInfo(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to parse WebUser:", error);
            sessionStorage.removeItem("WebUser"); // prevent repeated crashes
        }
    }, []);

    // Handle user login
    const handleLogin = (user) => {
        // user = { user_id, name, email, role_id, role_name }
        sessionStorage.setItem("WebUser", JSON.stringify(user));
        setUserInfo(user);
        navigate("/"); // redirect to home
    };


    // Handle logout with SweetAlert
    const handleLogout = () => {
        sessionStorage.removeItem("WebUser");
        setUserInfo(null);

        Swal.fire({
            icon: 'success',
            title: 'Logged out',
            text: 'You have been successfully logged out.',
            timer: 2000,
            showConfirmButton: false,
        }).then(() => {
            navigate("/"); // redirect after alert
        });
    };

    // All app routes
    return (
        <CartProvider userInfo={userInfo}>
            <Routes>
                <Route path="/" element={<Home userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/about" element={<About userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/contact" element={<Contact userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/shop" element={<Shop userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/shop-grid" element={<ShopGrid userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/shoping-cart" element={<Cart userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/checkout" element={<Checkout userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/product-tracking" element={<ProductTracking userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/product-orders-list" element={<ProductOrdersList userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/blog" element={<Blog userInfo={userInfo} handleLogout={handleLogout} />} />
                <Route path="/login-register" element={<LoginRegister handleLogin={handleLogin} handleLogout={handleLogout} />} />
            </Routes>
        </CartProvider>

    );
};

export default WebsiteRoutes;
