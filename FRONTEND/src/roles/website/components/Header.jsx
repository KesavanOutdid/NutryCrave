import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";

const Header = ({ userInfo, handleLogout }) => {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (path) => location.pathname === path ? "active" : "";
    
    const { cartTotalCounts, loading } = useCartContext();

    return (
        <div>
            {/* Mobile Menu Overlay */}
            <div
                className="humberger__menu__overlay"
                style={{ display: menuOpen ? "block" : "none" }}
                onClick={() => setMenuOpen(false)}
            ></div>

            {/* Mobile Menu Wrapper */}
            <div
                className="humberger__menu__wrapper"
                style={{ left: menuOpen ? "0" : "-100%" }}
            >
                <div className="humberger__menu__logo">
                    <Link to="/"><img src="/assets/img/logo.png" alt="Logo" style={{ maxWidth: '30%' }} /></Link>
                </div>

                <div className="humberger__menu__cart">
                    <ul>
                        <li><Link to="#"><i className="fa fa-shopping-bag"></i> <span>3</span></Link></li>
                    </ul>
                    <div className="header__cart__price">item: <span>₹150.00</span></div>
                </div>

                <div className="humberger__menu__widget">
                    <div className="header__top__right__auth">
                        {userInfo?.email ? (
                            <button onClick={handleLogout} className="fa fa-user">
                                <i className="bi bi-box-arrow-right"></i> Logout
                            </button>
                        ) : (
                            <Link to="/login-register" className="fa fa-user">Login</Link>
                        )}
                    </div>
                </div>

                <nav className="humberger__menu__nav mobile-menu">
                    <ul>
                        <li className={isActive("/")}><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                        <li className={isActive("/shop-grid")}><Link to="/shop-grid" onClick={() => setMenuOpen(false)}>Shop</Link></li>
                        <li>
                            <Link to="#">Pagessss</Link>
                            <ul className="header__menu__dropdown">
                                {/* <li><Link to="/product-tracking">Product Tracking</Link></li> */}
                                <li><Link to="/product-orders-list">Orders</Link></li>
                                <li><Link to="/shoping-cart">Shopping Cart</Link></li>
                                <li><Link to="/checkout">Checkout</Link></li>
                                <li><Link to="/blog-details">Blog Details</Link></li>
                            </ul>
                        </li>
                        <li className={isActive("/blog")}><Link to="/blog">Blog</Link></li>
                        <li className={isActive("/contact")}><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>

                <div id="mobile-menu-wrap"></div>

                <div className="header__top__right__social">
                    <a href="#"><i className="fa fa-facebook"></i></a>
                    <a href="#"><i className="fa fa-twitter"></i></a>
                    <a href="#"><i className="fa fa-instagram"></i></a>
                    <a href="#"><i className="fa fa-whatsapp"></i></a>
                </div>

                <div className="humberger__menu__contact">
                    <ul>
                        <li>{userInfo && (
                            <li>
                                Welcome: {userInfo?.data?.name}
                            </li>
                        )}</li>
                        <li>Free Shipping for all Order of ₹999</li>
                    </ul>
                </div>
            </div>

            {/* Header Section */}
            <header className="header">
                <div className="header__top">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 col-md-6">
                                <div className="header__top__left">
                                    <ul>
                                        <li>{userInfo && (
                                            <li>
                                                Welcome: {userInfo?.data?.name}
                                            </li>
                                        )}</li>
                                        <li>Free Shipping for all Order of ₹999</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6">
                                <div className="header__top__right">
                                    <div className="header__top__right__social">
                                        <a href="#"><i className="fa fa-facebook"></i></a>
                                        <a href="#"><i className="fa fa-twitter"></i></a>
                                        <a href="#"><i className="fa fa-instagram"></i></a>
                                        <a href="#"><i className="fa fa-whatsapp"></i></a>
                                    </div>
                                    <div className="header__top__right__auth">
                                        {userInfo ? (
                                            <Link onClick={handleLogout} className="fa fa-user">
                                                <i className="bi bi-box-arrow-right"></i> Logout
                                            </Link>
                                        ) : (
                                            <Link to="/login-register" className="fa fa-user"> Login</Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-3">
                            <div className="header__logo">
                                <Link to="/"><img src="/assets/img/logo.png" alt="Logo" style={{ maxWidth: '30%' }} /></Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <nav className="header__menu">
                                <ul>
                                    <li className={isActive("/")}><Link to="/">Home</Link></li>
                                    <li className={isActive("/shop-grid")}><Link to="/shop-grid">Shop</Link></li>
                                    <li>
                                        <Link to="#">Pages</Link>
                                        <ul className="header__menu__dropdown devBorder">
                                            {/* <li><Link to="/product-tracking">Product Tracking</Link></li> */}
                                            <li><Link to="/product-orders-list">Orders</Link></li>
                                            <li><Link to="/shoping-cart">Shopping Cart</Link></li>
                                            {/* <li><Link to="/checkout">Checkout</Link></li> */}
                                            {/* <li><Link to="/blog-details">Blog Details</Link></li> */}
                                        </ul>
                                    </li>
                                    <li className={isActive("/blog")}><Link to="/blog">Blog</Link></li>
                                    <li className={isActive("/contact")}><Link to="/contact">Contact</Link></li>
                                </ul>
                            </nav>
                        </div>
                        <div className="col-lg-3">
                            <div className="header__cart">
                                <ul>
                                    <li>
                                        <Link to="/shoping-cart">
                                            <i className="fa fa-shopping-bag"></i>
                                            <span>
                                                {loading
                                                    ? 0
                                                    : cartTotalCounts?.totalCount || 0}
                                            </span>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="humberger__open" style={{ cursor: "pointer" }} onClick={() => setMenuOpen(true)}>
                        <i className="fa fa-bars"></i>
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;
