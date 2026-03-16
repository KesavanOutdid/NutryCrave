import React, { useState, useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import { useNavigate } from 'react-router-dom';
import { useCartContext } from "../context/CartContext";

const Cart = ({ userInfo, handleLogout }) => {
    const { cartTotalCounts, refetchCart } = useCartContext();

    const heroRef = useRef(null);
    const [cartProducts, setCartProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredItem, setHoveredItem] = useState(null);

    useEffect(() => {
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const fetchCartProducts = async () => {
        if (!userInfo?.data?.user_id || !userInfo?.data?.email) return;

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/fetchCartProducts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: userInfo.data.user_id,
                    email: userInfo.data.email,
                })
            });

            const result = await response.json();
            setCartProducts(result.success ? result.cartProducts : []);
            await refetchCart(); 
        } catch (error) {
            console.error("Error fetching cart products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartProducts();
    }, [userInfo]);

    const updateCartQuantity = async (cart_id, newQty) => {
        const product = cartProducts.find(p => p.cart_id === cart_id);
        if (!product) return;

        const updatedItem = {
            cart_id: product.cart_id,
            product_id: product.product_id,
            total: product.price * newQty,
            quantity: newQty,
        };

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/cartPageAdd', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedItem)
            });

            const result = await response.json();
            if (response.ok) {
                fetchCartProducts();
                await refetchCart(); 
            } else {
                if (response.status === 400 && result.message.includes('in stock')) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Stock Limit Reached',
                        text: result.message,
                    });
                } else {
                    Swal.fire('Update Failed', result.message || 'Unable to update cart.', 'error');
                }
            }
        } catch (error) {
            console.error('Error updating cart:', error);
        }
    };

    const handleRemove = async (cart_id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'This item will be removed from your cart.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, remove it!',
            cancelButtonText: 'Cancel'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/removeCartProduct', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ cart_id })
                    });

                    const res = await response.json();
                    if (response.ok) {
                        Swal.fire('Removed!', res.message || 'The item has been removed.', 'success');
                        fetchCartProducts();
                        await refetchCart(); 
                    } else {
                        Swal.fire('Failed', res.message || 'Could not remove item.', 'error');
                    }
                } catch (error) {
                    console.error('Remove error:', error);
                }
            }
        });
    };

    const grandTotal = cartProducts.reduce((acc, product) => {
        const baseTotal = product.price * product.quantity + product.pakingfee;
        const withGst = baseTotal * (1 + (product.gst || 0) / 100);
        const withDiscount = withGst * (1 - (product.discount || 0) / 100);
        return acc + withDiscount;
    }, 0);

    const navigate = useNavigate();

    const handleProceedToCheckout = () => {
        const grandTotal = cartProducts.reduce((sum, product) => {
            const itemTotal = (product.price * product.quantity + product.pakingfee) *
                (1 + (product.gst || 0) / 100) *
                (1 - (product.discount || 0) / 100);
            return sum + itemTotal;
        }, 0);

        navigate('/checkout', {
            state: {
                cartProducts,
                grandTotal: grandTotal.toFixed(2)
            }
        });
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
                                <h2>Cart</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Cart</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Shoping Cart Section Begin --> */}
            <section className="shoping-cart spad">
                {cartProducts.length === 0 ? (
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12" style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '18px', marginBottom: '20px' }}>
                                    🛒 Your cart is empty.
                                </p>
                                <a
                                    href="/shop-grid"
                                    style={{
                                        backgroundColor: '#7fad39',
                                        color: 'white',
                                        padding: '10px 20px',
                                        borderRadius: '8px',
                                        textDecoration: 'none',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    Go to Product Page
                                </a>
                            </div>
                        </div>
                    </div>
                ) : (

                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="shoping__cart__table" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                    {loading ? (
                                        <p>Loading...</p>
                                    ) : (
                                        <table>
                                            <thead className="table-light" style={{ position: 'sticky', top: 0, zIndex: 1, background: '#fff', textAlign: 'center' }}>
                                                <tr>
                                                    <th className="shoping__product">Products</th>
                                                    <th>Price</th>
                                                    <th>Quantity</th>
                                                    <th>GST(%)</th>
                                                    <th>Discount(%)</th>
                                                    <th>Pakingfee</th>
                                                    <th>Total</th>
                                                    <th>Option</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {cartProducts.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" style={{ textAlign: 'center' }}>No items in cart.</td>
                                                    </tr>
                                                ) : (
                                                    cartProducts.map((product, index) => (
                                                        <tr key={product._id}>
                                                            <td className="shoping__cart__item">
                                                                <img
                                                                    src={`/upload/img/${product.image}`}
                                                                    alt={product.name}
                                                                    style={{ maxWidth: '25%', borderRadius: '8px' }}
                                                                />
                                                                <h5>{product.name}</h5>
                                                            </td>
                                                            <td className="shoping__cart__price">₹{product.price}</td>
                                                            <td className="shoping__cart__quantity">
                                                                <div className="product__details__quantity">
                                                                    <div className="quantity">
                                                                        <div className="pro-qty" style={{ display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '20px' }}>
                                                                            <button
                                                                                onClick={() => updateCartQuantity(product.cart_id, Math.max(1, product.quantity - 1))}
                                                                                style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}
                                                                            >−</button>
                                                                            <input
                                                                                type="text"
                                                                                style={{ color: '#7fad39', fontSize: 'x-large' }}
                                                                                value={product.quantity}
                                                                                readOnly
                                                                            />
                                                                            <button
                                                                                onClick={() => updateCartQuantity(product.cart_id, product.quantity + 1)}
                                                                                style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}
                                                                            >+</button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="shoping__cart__total">{product.gst}%</td>
                                                            <td className="shoping__cart__total">{product.discount}%</td>
                                                            <td className="shoping__cart__total"> ₹{product.pakingfee}</td>
                                                            <td className="shoping__cart__total">
                                                                ₹{(
                                                                    (product.price * product.quantity + product.pakingfee) * (1 + (product.gst || 0) / 100) * (1 - (product.discount || 0) / 100)
                                                                ).toFixed(2)}
                                                            </td>

                                                            <td
                                                                onClick={() => handleRemove(product.cart_id)}
                                                                onMouseEnter={() => setHoveredItem(product._id)}
                                                                onMouseLeave={() => setHoveredItem(null)}
                                                                style={{
                                                                    color: hoveredItem === product._id ? 'red' : 'inherit',
                                                                    cursor: 'pointer',
                                                                    textAlign: 'center',
                                                                }}
                                                            >
                                                                <i className="fa fa-trash"></i>
                                                            </td>

                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    )}

                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="shoping__cart__btns">
                                    <a href="/" className="primary-btn cart-btn devBorder">CONTINUE SHOPPING</a>
                                    <a href="/shoping-cart" className="primary-btn cart-btn cart-btn-right devBorder"><span className="icon_loading"></span>Upadate Cart</a>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="shoping__continue">
                                    {/* <div className="shoping__discount">
                                    <h5>Discount Codes</h5>
                                    <form action="#">
                                        <input type="text" className="devBorder" placeholder="Enter your coupon code" />
                                        <button type="submit" className="site-btn devBorder">APPLY COUPON</button>
                                    </form>
                                </div> */}
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="shoping__checkout devBorder">
                                    <h5>Cart Total</h5>
                                    <ul>
                                        <li>Grand Total <span style={{ color: '#7fad39' }}>₹{grandTotal.toFixed(2)}</span></li>
                                    </ul>
                                    <p onClick={handleProceedToCheckout} className="primary-btn devBorder">PROCEED TO CHECKOUT</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>
            {/* <!-- Shoping Cart Section End --> */}
            <Footer />
        </div>
    );
};
export default Cart;