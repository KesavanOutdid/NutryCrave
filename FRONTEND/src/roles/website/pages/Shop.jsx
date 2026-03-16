import React, { useState, useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useCartContext } from "../context/CartContext";

const Shop = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);
    const { cartTotalCounts, refetchCart } = useCartContext();

    useEffect(() => {
        // Scroll to the hero section when the page loads
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const location = useLocation();
    const product = location.state;
    console.log(product);

    const images = [
        product.dp,
        product.sub_img_1,
        product.sub_img_2,
        product.sub_img_3,
        product.sub_img_4,
    ].filter(Boolean); // Remove any undefined/null values

    // Set default main image to dp or first available sub image
    const [mainImage, setMainImage] = useState(images[0]);

    useEffect(() => {
        setMainImage(images[0]);
    }, [product]);

    // quantity
    const [quantity, setQuantity] = useState(1);

    const increaseQty = () => {
        if (quantity < product.quantity) {
            setQuantity(quantity + 1);
        } else {
            Swal.fire({
                icon: 'warning',
                title: 'Stock Limit Reached',
                text: `Currently in stock: ${product.quantity}. You can't add more.`,
            });
        }
    };

    const decreaseQty = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const navigate = useNavigate();

    const handleAddToCart = async () => {
        if (!userInfo?.data?.email) {
            Swal.fire({
                icon: 'warning',
                title: 'Please log in',
                text: 'You must be logged in to add products to your cart.',
                confirmButtonText: 'OK'
            });
            return;
        }

        const cartItem = {
            product_id: product.product_id,
            name: product.name,
            image: product.dp,
            price: product.price,
            quantity: quantity,
            gst: product.gst,
            discount: product.discount,
            pakingfee: product.pakingfee,
            weight: product.weight,
            total: product.price * quantity,
            user_id: userInfo?.data?.user_id,
            email: userInfo?.data?.email,
        };

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/cartAdd', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cartItem)
            });

            const result = await response.json();

            if (response.ok) {
                // Swal.fire('Success', result.message || 'Product added to cart!', 'success');

                // Optionally redirect to cart
                navigate('/shoping-cart');
            } else {
                if (response.status === 400 && result.message.includes('in stock')) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Stock Limit Reached',
                        text: result.message,
                    });
                    navigate('/shoping-cart');
                    await refetchCart();
                } else {
                    Swal.fire('Add to Cart Failed', result.message || 'Something went wrong.', 'error');
                }

            }

        } catch (error) {
            Swal.fire('Error', 'Server error. Please try again later.', 'error');
            console.error('Error adding to cart:', error);
        }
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
                                <h2>Shop Details</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Shop Details</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Product Details Section Begin --> */}
            <section className="product-details spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-6">
                            <div className="product__details__pic">
                                {/* Main Image */}
                                <div className="product__details__pic__item">
                                    <img
                                        className="product__details__pic__item--large"
                                        style={{
                                            border: "3px solid #7fad39",
                                            borderRadius: "8px",
                                            width: "400px",
                                            height: "500px",
                                            objectFit: "cover",
                                        }}
                                        src={`/upload/img/${mainImage}`}
                                        alt="Main"
                                    />
                                </div>

                                {/* Thumbnails */}
                                <div
                                    className="product__details__thumbnails"
                                    style={{
                                        display: "flex",
                                        overflowX: "auto",
                                        marginTop: "10px",
                                        gap: "10px",
                                    }}
                                >
                                    {images.map((img, idx) => (
                                        <img
                                            key={idx}
                                            src={`/upload/img/${img}`}
                                            alt={`Thumbnail ${idx + 1}`}
                                            style={{
                                                width: "80px",
                                                height: "100px",
                                                objectFit: "cover",
                                                cursor: "pointer",
                                                border:
                                                    mainImage === img ? "2px solid #7fad39" : "1px solid #ccc",
                                                borderRadius: "8px",
                                            }}
                                            onClick={() => setMainImage(img)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="product__details__text">
                                <h3>{product.name}</h3>
                                <div className="product__details__price" style={{ color: 'black' }}>Price: ₹{product.price}</div>
                                {product.quantity > 0 && (
                                    <div className="product__details__quantity">
                                        <div className="quantity">
                                            <div
                                                className="pro-qty"
                                                style={{
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    borderRadius: '20px'
                                                }}
                                            >
                                                <button
                                                    onClick={decreaseQty}
                                                    style={{
                                                        border: 'none',
                                                        background: 'none',
                                                        fontSize: '20px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    −
                                                </button>
                                                <input
                                                    type="text"
                                                    style={{ color: '#7fad39', fontSize: 'x-large' }}
                                                    value={quantity}
                                                    readOnly
                                                />
                                                <button
                                                    onClick={increaseQty}
                                                    style={{
                                                        border: 'none',
                                                        background: 'none',
                                                        fontSize: '20px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {product.quantity > 0 ? (
                                    <p
                                        className="primary-btn"
                                        style={{ borderRadius: '20px' }}
                                        onClick={handleAddToCart}
                                    >
                                        ADD TO CART
                                    </p>
                                ) : (
                                    <p
                                        className="primary-btn"
                                        style={{ borderRadius: '20px', backgroundColor: 'red', cursor: 'not-allowed' }}
                                    >
                                        OUT OF STOCK
                                    </p>
                                )}

                                {/* <p className="primary-btn" style={{ borderRadius: '20px' }} onClick={handleAddToCart}>ADD TO CARD</p> */}
                                <a href="/" className="primary-btn" style={{ borderRadius: '20px' }}>BACK</a>
                                <ul style={{ borderTop: "1px solid #7fad39;" }}>
                                    <li><b>Availability</b> <span>{product.quantity} In Stock</span></li>
                                    <li><b>Weight</b> <span>{product.weight}g</span></li>
                                    <li><b>Product Specification</b> <span><a
                                        href={`/upload/pdf/${product.product_specifications}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline-info btn-sm"
                                    >
                                        View-PDF
                                    </a></span></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <div className="product__details__tab">
                                <ul className="nav nav-tabs" role="tablist">
                                    <li className="nav-item">
                                        <a className="nav-link active" data-toggle="tab" href="#tabs-1" role="tab"
                                            aria-selected="true">Description</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" data-toggle="tab" href="#tabs-2" role="tab"
                                            aria-selected="false">Information</a>
                                    </li>
                                </ul>
                                <div className="tab-content">
                                    <div className="tab-pane active" id="tabs-1" role="tabpanel">
                                        <div className="product__details__tab__desc">
                                            <h6>Products Description</h6>
                                            <p>{product.description}</p>
                                        </div>
                                    </div>
                                    <div className="tab-pane" id="tabs-2" role="tabpanel">
                                        <div className="product__details__tab__desc">
                                            <h6>Products Infomation</h6>
                                            <p>{product.information}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Product Details Section End --> */}

            <Footer />
        </div>
    );
};
export default Shop;