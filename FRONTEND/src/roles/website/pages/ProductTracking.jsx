import React, { useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProductTracking = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);

    useEffect(() => {
        // Scroll to the hero section when the page loads
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            {/* <!-- Breadcrumb Section Begin --> */}
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="breadcrumb__text">
                                <h2>Product Tracking</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Product Tracking</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Product Tracking Section Begin --> */}
            <section className="shoping-cart spad">
                <div className="container">
                    <div className="row justify-content-center mb-4">
                        <div className="col-12 col-md-6 mb-2 mb-md-0">
                            <div className="d-flex flex-column flex-md-row gap-2">
                                <input type="text" className="form-control devBorder flex-fill" placeholder="Search orders..." style={{ height: '100%' }} />
                                <div className="col-12 col-md-2">
                                    <button className="site-btn devBorder" style={{ height: '100%' }} > Search </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Orders Table */}
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="shoping__cart__table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th className="shoping__product">Products</th>
                                            <th>Quantity</th>
                                            <th>Price</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="shoping__cart__item">
                                                <img src="/assets/img/categories/peanut-bar.png" alt="" style={{ maxWidth: '25%' }} />
                                                <h5>Peanut Bar</h5>
                                            </td>
                                            <td className="shoping__cart__price">
                                                2
                                            </td>
                                            <td className="shoping__cart__price">
                                                ₹55.00
                                            </td>
                                            <td className="shoping__cart__total">
                                                ₹110.00
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--Product Tracking Section End --> */}
            <Footer />
        </div>
    );
};
export default ProductTracking;