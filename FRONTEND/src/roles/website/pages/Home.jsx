import React, { useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import SwiperCore from 'swiper';
SwiperCore.use([FreeMode]);
import useHome from "../hooks/useHome";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Home = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();

    const {
        products, loading, selectedCategory, setSelectedCategory, hoverIndex, setHoverIndex, showDropdown, setShowDropdown,
        handleSearch, searchTerm, setSearchTerm, currentPage, setCurrentPage, totalPages, currentProducts, uniqueNames, toggleDropdown
    } = useHome();

   
    const handleView = (product) => {
        navigate("/shop", { state: product });
    };
    
    return (
        <div>
            <Header userInfo={userInfo} handleLogout={handleLogout} />
            {/* <!-- Hero Section Begin --> */}
            <section className="hero">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3">
                            <div className="hero__categories" style={{ position: 'relative' }}>
                                <div
                                    className="hero__categories__all"
                                    onClick={toggleDropdown}
                                    style={{ cursor: 'pointer', userSelect: 'none' }}
                                >
                                    <i className="fa fa-bars"></i>
                                    <span>All categories</span>
                                </div>

                                {showDropdown && (
                                    <ul
                                        className="dropdown-list"
                                        style={{
                                            position: 'absolute',
                                            top: '100%',
                                            left: 0,
                                            background: 'white',
                                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                            zIndex: 10,
                                            margin: 0,
                                            padding: '10px',
                                            listStyle: 'none',
                                            width: '262px'
                                        }}
                                    >
                                        {/* All Products */}
                                        <li
                                            onMouseEnter={() => setHoverIndex('all')}
                                            onMouseLeave={() => setHoverIndex(null)}
                                            style={{
                                                padding: '8px 10px',
                                                borderRadius: '5px',
                                                backgroundColor:
                                                    selectedCategory === null
                                                        ? '#7fad39'
                                                        : hoverIndex === 'all'
                                                            ? 'lightblue'
                                                            : 'transparent'
                                            }}
                                        >
                                            <a
                                                href="#productShow"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setSelectedCategory(null);
                                                    setCurrentPage(1);
                                                    const target = document.getElementById("productShow");
                                                    if (target) {
                                                        target.scrollIntoView({ behavior: "smooth" });
                                                    }
                                                    setShowDropdown(false); // close dropdown
                                                }}
                                                style={{ color: 'black', textDecoration: 'none' }}
                                            >
                                                All Products
                                            </a>
                                        </li>

                                        {/* Dynamic category list */}
                                        {uniqueNames.map((name, index) => (
                                            <li
                                                key={index}
                                                onMouseEnter={() => setHoverIndex(index)}
                                                onMouseLeave={() => setHoverIndex(null)}
                                                style={{
                                                    padding: '8px 10px',
                                                    borderRadius: '5px',
                                                    backgroundColor:
                                                        selectedCategory === name
                                                            ? '#7fad39'
                                                            : hoverIndex === index
                                                                ? 'lightblue'
                                                                : 'transparent'
                                                }}
                                            >
                                                <a
                                                    href="#productShow"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setSelectedCategory(name);
                                                        setCurrentPage(1);
                                                        const target = document.getElementById("productShow");
                                                        if (target) {
                                                            target.scrollIntoView({ behavior: "smooth" });
                                                        }
                                                        setShowDropdown(false); // close dropdown
                                                    }}
                                                    style={{ color: 'black', textDecoration: 'none' }}
                                                >
                                                    {name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-9">
                            <div className="hero__search">
                                <div className="hero__search__form">
                                    <form onSubmit={handleSearch}>
                                        <div className="hero__search__categories">
                                            All Categories
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="What do you need?"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            required
                                        />
                                        <button type="submit" className="site-btn">SEARCH</button>
                                    </form>
                                </div>

                                <div className="hero__search__phone">
                                    <div className="hero__search__phone__icon">
                                        <i className="fa fa-phone"></i>
                                    </div>
                                    <div className="hero__search__phone__text">
                                        <h5>+91 80959 45298</h5>
                                        <span>support 24/7 time</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="hero__item set-bg" style={{ backgroundImage: "url('/assets/img/hero/banner2.jpg')" }}>
                                <div className="hero__text">
                                    <span>Fresh, Natural, Healthy</span>
                                    <h2>Nutry Crave <br />100% Organic</h2>
                                    <p>Free Shipping for all Order of ₹999</p>
                                    {/* <a href="#" className="primary-btn">SHOP NOW</a> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Hero Section End --> */}

            {/* <!-- Categories Section Begin --> */}
            <section className="categories">
                <div className="container">
                    <Swiper
                        modules={[Autoplay, FreeMode]}
                        dir="rtl"
                        loop={true}
                        freeMode={true}
                        grabCursor={false}
                        speed={3500} // adjust for faster or slower smoothness
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            reverseDirection: true,
                        }}
                        slidesPerView="auto"
                        spaceBetween={20}
                    >
                        {products.map((product, index) => (
                            <SwiperSlide
                                key={index}
                                style={{ width: "250px" }} // consistent width for auto scroll
                            >
                                <div
                                    className="categories__item set-bg"
                                    style={{
                                        backgroundImage: `url(/upload/img/${product.dp})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        height: "200px",
                                        display: "flex",
                                        alignItems: "flex-end",
                                        padding: "20px",
                                        color: "#fff",
                                        backgroundColor: '#F3F6FA',
                                        borderRadius: "15px",
                                    }}
                                >
                                    <h5>
                                        <a href="#" style={{ color: "black", textDecoration: "none" }}>
                                            {product.name}
                                        </a>
                                    </h5>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
            {/* <!-- Categories Section End --> */}

            {/* <!-- Featured Section Begin --> */}
            <section className="featured spad" id="productShow">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title">
                                <h2>Product</h2>
                            </div>
                            <div className="featured__controls">
                                {/* <ul className="featured__controls">
                                    {categories2.map(cat => (
                                        <li
                                            key={cat.value}
                                            className={activeFilter === cat.value ? "active" : ""}
                                            onClick={() => setActiveFilter(cat.value)}
                                        >
                                            {cat.label}
                                        </li>
                                    ))}
                                </ul> */}
                            </div>
                        </div>
                    </div>

                    <div className="row featured__filter">
                        {loading ? (
                            <div className="col-12 text-center">
                                <h4>Loading...</h4>
                            </div>
                        ) : (
                            currentProducts.map((product) => (
                                <div className="col-lg-3 col-md-4 col-sm-6 mix" key={product._id}>
                                    <div
                                        className="featured__item"
                                        style={{
                                            backgroundColor: "#f3f6fa",
                                            borderRadius: "15px",
                                            padding: "10px"
                                        }}
                                    >
                                        <div
                                            className="featured__item__pic set-bg"
                                            style={{
                                                backgroundImage: `url(/upload/img/${product.dp})`,
                                                backgroundSize: "cover",
                                                height: "200px",
                                                borderRadius: "10px"
                                            }}
                                        >
                                            <ul className="featured__item__pic__hover">
                                                <li>
                                                    <a onClick={() => handleView(product)}>
                                                        <i className="fa fa-eye"></i>
                                                    </a>
                                                </li>
                                                {/* <li>
                                                    <a href="#">
                                                        <i className="fa fa-shopping-cart"></i>
                                                    </a>
                                                </li> */}
                                            </ul>
                                        </div>
                                        <div className="featured__item__text">
                                            <h6><a href="#">{product.name}</a></h6>
                                            <h5>₹{product.price}</h5>
                                            <p>{product.weight}g</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="product__pagination text-center mt-4">
                            {[...Array(totalPages)].map((_, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage(i + 1);
                                    }}
                                    style={{
                                        margin: '0 5px',
                                        fontWeight: currentPage === i + 1 ? 'bold' : 'normal',
                                        color: currentPage === i + 1 ? '#7fad39' : 'inherit',
                                        border: currentPage === i + 1 ? '1px solid #7fad39' : '1px solid #b2b2b2',
                                        // padding: '5px 10px',
                                        //   borderRadius: '5px',
                                        textDecoration: 'none',
                                        display: 'inline-block'
                                    }}
                                >
                                    {i + 1}
                                </a>
                            ))}
                            {currentPage < totalPages && (
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage(currentPage + 1);
                                    }}
                                    style={{
                                        marginLeft: '5px',
                                        //   padding: '5px 10px',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <i className="fa fa-long-arrow-right"></i>
                                </a>
                            )}
                        </div>
                    )}

                </div>
            </section>
            {/* <!-- Featured Section End --> */}

            {/* <!-- Banner Begin --> */}
            <div className="banner">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-6">
                            <div className="banner__pic">
                                <img src="/assets/img/hero/banner4.jpg" alt="" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-6">
                            <div className="banner__pic">
                                <img src="/assets/img/hero/banner5.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Banner End --> */}

            {/* <!-- Latest Product Section Begin --> */}
            <section className="latest-product spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="latest-product__text">
                                <h4>Latest Products</h4>
                                <section className="latest-product__slider">
                                    <Swiper
                                        modules={[Autoplay, FreeMode]}
                                        dir="rtl"
                                        freeMode={true}
                                        grabCursor={false}
                                        loop={true}
                                        speed={10000}
                                        autoplay={{
                                            delay: 0,
                                            disableOnInteraction: false,
                                        }}
                                        slidesPerView="auto"
                                        spaceBetween={30}
                                    >
                                        {products.filter(p => p.product_type === 'Latest Products').length > 0 ? (
                                            products.filter(p => p.product_type === 'Latest Products').map((product, index) => (
                                                <SwiperSlide key={index} style={{ width: "250px" }}>
                                                    <a href="#" className="latest-product__item">
                                                        <div className="latest-product__item__pic">
                                                            <img src={`/upload/img/${product.dp}`} alt={product.name} />
                                                        </div>
                                                        <div className="latest-product__item__text">
                                                            <h6>{product.name}</h6>
                                                            <span>₹{product.price}</span>
                                                        </div>
                                                    </a>
                                                </SwiperSlide>
                                            ))
                                        ) : (
                                            <div style={{ padding: '1rem', color: 'gray' }}>No Top Rated Products found.</div>
                                        )}
                                    </Swiper>
                                </section>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="latest-product__text">
                                <h4>Top Rated Products</h4>
                                <section className="latest-product__slider">
                                    <Swiper
                                        modules={[Autoplay, FreeMode]}
                                        dir="rtl"
                                        freeMode={true}
                                        grabCursor={false}
                                        loop={true}
                                        speed={10000}
                                        autoplay={{
                                            delay: 0,
                                            disableOnInteraction: false,
                                        }}
                                        slidesPerView="auto"
                                        spaceBetween={30}
                                    >
                                        {products.filter(p => p.product_type === 'Top Rated Products').length > 0 ? (
                                            products.filter(p => p.product_type === 'Top Rated Products').map((product, index) => (
                                                <SwiperSlide key={index} style={{ width: "250px" }}>
                                                    <a href="#" className="latest-product__item">
                                                        <div className="latest-product__item__pic">
                                                            <img src={`/upload/img/${product.dp}`} alt={product.name} />
                                                        </div>
                                                        <div className="latest-product__item__text">
                                                            <h6>{product.name}</h6>
                                                            <span>₹{product.price}</span>
                                                        </div>
                                                    </a>
                                                </SwiperSlide>
                                            ))
                                        ) : (
                                            <div style={{ padding: '1rem', color: 'gray' }}>No Top Rated Products found.</div>
                                        )}
                                    </Swiper>
                                </section>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="latest-product__text">
                                <h4>Review Products</h4>
                                <section className="latest-product__slider">
                                    <Swiper
                                        modules={[Autoplay, FreeMode]}
                                        dir="rtl"
                                        freeMode={true}
                                        grabCursor={false}
                                        loop={true}
                                        speed={10000}
                                        autoplay={{
                                            delay: 0,
                                            disableOnInteraction: false,
                                        }}
                                        slidesPerView="auto"
                                        spaceBetween={30}
                                    >
                                        {products.filter(p => p.product_type === 'Review Products').length > 0 ? (
                                            products.filter(p => p.product_type === 'Review Products').map((product, index) => (
                                                <SwiperSlide key={index} style={{ width: "250px" }}>
                                                    <a href="#" className="latest-product__item">
                                                        <div className="latest-product__item__pic">
                                                            <img src={`/upload/img/${product.dp}`} alt={product.name} />
                                                        </div>
                                                        <div className="latest-product__item__text">
                                                            <h6>{product.name}</h6>
                                                            <span>₹{product.price}</span>
                                                        </div>
                                                    </a>
                                                </SwiperSlide>
                                            ))
                                        ) : (
                                            <div style={{ padding: '1rem', color: 'gray' }}>No Review Products found.</div>
                                        )}
                                    </Swiper>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Latest Product Section End --> */}

            {/* <!-- Blog Section Begin --> */}
            <section className="from-blog spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title from-blog__title">
                                <h2>From The Blog</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/peanut-bar.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 4,2025</li>
                                    </ul>
                                    <h5><a href="#">Peanut Bar</a></h5>
                                    <p>Peanut balls are so yummy and tasty, with that perfect crunchy and sweet mix that feels healthy too. They make a great snack when you want something satisfying and natural!</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/Sesame-bar.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 5,2025</li>
                                    </ul>
                                    <h5><a href="#">Sesame Bar</a></h5>
                                    <p>Sesame bars are so tasty and crunchy, a really healthy snack that satisfies my sweet tooth. I love how natural and flavorful they are—perfect for anytime energy!</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/puffed-rice-balls.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 6,2025</li>
                                    </ul>
                                    <h5><a href="#">Puffed Rice Balls</a></h5>
                                    <p>Puffed rice balls are super yummy and light, making a tasty and healthy snack anytime. I love their crunchy texture and how they’re perfect for a quick energy boost!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Blog Section End --> */}

            <Footer />
        </div>
    );
};
export default Home;