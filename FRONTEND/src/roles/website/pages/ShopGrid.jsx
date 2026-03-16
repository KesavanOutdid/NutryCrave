import React, { useState, useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ShopGrid = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);
    const navigate = useNavigate();
    const [hoverIndex, setHoverIndex] = useState(null);

    useEffect(() => {
        // Scroll to the hero section when the page loads
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.post('http://192.168.1.222:3232/nutryCraveWebsite/fetchAllProducts');
                console.log(response)
                if (response.data.success) {
                    setProducts(response.data.allProducts); // Sets the product array
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
                setProducts([]);
            } finally {
                setLoading(false); // Stops the loading state
            }
        };

        fetchProducts();
    }, []);

    // const [currentPage, setCurrentPage] = useState(1);
    // const productsPerPage = 6;
    // const [shuffledProducts, setShuffledProducts] = useState([]);

    // // Shuffle function
    // const shuffleArray = (array) => {
    //     const shuffled = [...array];
    //     for (let i = shuffled.length - 1; i > 0; i--) {
    //         const j = Math.floor(Math.random() * (i + 1));
    //         [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    //     }
    //     return shuffled;
    // };

    // // Shuffle products only once when `products` is loaded
    // useEffect(() => {
    //     if (products.length) {
    //         setShuffledProducts(shuffleArray(products));
    //     }
    // }, [products]);

    // const totalPages = Math.ceil(shuffledProducts.length / productsPerPage);
    // const paginatedProducts = shuffledProducts.slice(
    //     (currentPage - 1) * productsPerPage,
    //     currentPage * productsPerPage
    // );


    const [selectedCategory, setSelectedCategory] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 6;
    const [shuffledProducts, setShuffledProducts] = useState([]);

    // Shuffle function
    const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    // Shuffle products only once when `products` is loaded
    useEffect(() => {
        if (products.length) {
            setShuffledProducts(shuffleArray(products));
        }
    }, [products]);

    // Filter products by selectedCategory
    const filteredProducts = selectedCategory
        ? shuffledProducts.filter(product => product.name === selectedCategory)
        : shuffledProducts;

    // Pagination logic based on filtered list
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    const handleView = (product) => {
        navigate("/shop", { state: product });
    };

    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            {/* <!-- Breadcrumb Section Begin --> */}
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="breadcrumb__text">
                                <h2>Shop Grid</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Shop Grid</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Product Section Begin --> */}
            <section class="product spad">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-3 col-md-5">
                            <div class="sidebar">
                                <div class="sidebar__item">
                                    <h4>All categories</h4>
                                    <ul>
                                        {/* All Products */}
                                        <li
                                            onMouseEnter={() => setHoverIndex('all')}
                                            onMouseLeave={() => setHoverIndex(null)}
                                            style={{
                                                paddingLeft: '10px',
                                                borderRadius: '10px',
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
                                                }}
                                            >
                                                All Products
                                            </a>
                                        </li>

                                        {/* Categories */}
                                        {products.map((product, index) => (
                                            <li
                                                key={index}
                                                onMouseEnter={() => setHoverIndex(index)}
                                                onMouseLeave={() => setHoverIndex(null)}
                                                style={{
                                                    paddingLeft: '10px',
                                                    borderRadius:'10px',
                                                    backgroundColor:
                                                        selectedCategory === product.name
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
                                                        setSelectedCategory(product.name);
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    {product.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* <div class="sidebar__item">
                                    <h4>Price</h4>
                                    <div class="price-range-wrap">
                                        <div class="price-range ui-slider ui-corner-all ui-slider-horizontal ui-widget ui-widget-content"
                                            data-min="10" data-max="540">
                                            <div class="ui-slider-range ui-corner-all ui-widget-header"></div>
                                            <span tabindex="0" class="ui-slider-handle ui-corner-all ui-state-default"></span>
                                            <span tabindex="0" class="ui-slider-handle ui-corner-all ui-state-default"></span>
                                        </div>
                                        <div class="range-slider">
                                            <div class="price-input">
                                                <input type="text" id="minamount" />
                                                <input type="text" id="maxamount" />
                                            </div>
                                        </div>
                                    </div>
                                </div> */}

                                {/* <div class="sidebar__item">
                                    <h4>Popular Size</h4>
                                    <div class="sidebar__item__size">
                                        <label for="large">
                                            Large
                                            <input type="radio" id="large" />
                                        </label>
                                    </div>
                                    <div class="sidebar__item__size">
                                        <label for="medium">
                                            Medium
                                            <input type="radio" id="medium" />
                                        </label>
                                    </div>
                                    <div class="sidebar__item__size">
                                        <label for="small">
                                            Small
                                            <input type="radio" id="small" />
                                        </label>
                                    </div>
                                    <div class="sidebar__item__size">
                                        <label for="tiny">
                                            Tiny
                                            <input type="radio" id="tiny" />
                                        </label>
                                    </div>
                                </div> */}

                            </div>
                        </div>
                        
                        <div className="col-lg-9 col-md-7" id="productShow">
                            <div className="row">
                                {loading ? (
                                    <div className="col-12 text-center">
                                        <h4>Loading...</h4>
                                    </div>
                                ) : paginatedProducts.length > 0 ? (
                                    paginatedProducts.map((product, index) => (
                                        <div key={index} className="col-lg-4 col-md-6 col-sm-6">
                                            <div className="product__item" style={{ backgroundColor: "#f3f6fa", borderRadius: "15px", padding: "10px" }}>
                                                <div
                                                    className="product__item__pic set-bg"
                                                    style={{
                                                        backgroundImage: `url('/upload/img/${product.dp}')`,
                                                        height: '200px',
                                                        backgroundSize: 'cover',
                                                        backgroundPosition: 'center'
                                                    }}
                                                >
                                                    <ul className="product__item__pic__hover">
                                                        <li>
                                                            <a onClick={() => handleView(product)}>
                                                                <i className="fa fa-eye"></i>
                                                            </a>
                                                        </li>
                                                        {/* <li><a href="#"><i className="fa fa-shopping-cart"></i></a></li> */}
                                                    </ul>
                                                </div>
                                                <div className="product__item__text">
                                                    <h6><a href="#">{product.name}</a></h6>
                                                    <h5>₹{product.price}</h5>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-12 text-center" style={{ padding: '1rem', color: 'gray' }}>
                                        No Latest Products found.
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="product__pagination">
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
                                                textDecoration: 'none',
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
                                            style={{ marginLeft: '5px' }}
                                        >
                                            <i className="fa fa-long-arrow-right"></i>
                                        </a>
                                    )}
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Product Section End --> */}
            <Footer />
        </div>
    );
};
export default ShopGrid;