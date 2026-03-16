import React, { useState, useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProductOrdersList = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);
    const [orderProducts, setOrderProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const orderProductList = async () => {
        if (!userInfo?.data?.user_id || !userInfo?.data?.email) return;

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/orderProductList', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: userInfo.data.user_id,
                    email: userInfo.data.email,
                })
            });

            const result = await response.json();
            setOrderProducts(result.success ? result.orderProducts : []);
        } catch (error) {
            console.error("Error fetching order products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        orderProductList();
    }, [userInfo]);

    const openModal = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    const closeModal = () => {
        setSelectedOrder(null);
        setShowModal(false);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "N/A";
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString();
    };

    const getValue = (val) => (val ? val : "N/A");

    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container text-center">
                    <div className="breadcrumb__text">
                        <h2>Product Orders List</h2>
                        <div className="breadcrumb__option">
                            <a href="/">Home</a>
                            <span>Product Orders</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="shoping-cart spad">
                <div className="container">
                    {loading ? (
                        <p>Loading...</p>
                    ) : orderProducts.length === 0 ? (
                            <div style={{ textAlign: 'center', }}>
                            <p style={{ color: 'gray' }}>Orders is empty</p>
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
                    ) : (
                        <div className="table-responsive" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                            <table className="table table-bordered">
                                <thead className="thead-dark" style={{ position: 'sticky', top: 0, zIndex: 1, background: '#fff', textAlign: 'center' }}>
                                    <tr style={{ textAlign: 'center' }}>
                                        <th>S.No</th>
                                        <th>Order ID</th>
                                        <th>Payment Status</th>
                                        <th>Order Status</th>
                                        <th>Grand Total</th>
                                        <th>Options</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...orderProducts].reverse().map((order, index) => (
                                        <tr key={order._id} style={{ textAlign: 'center' }}>
                                            <td>{index + 1}</td>
                                            <td>{order.customOrderId}</td>
                                            <td>{order.paymentStatus}</td>
                                            <td>{order.orderStatus}</td>
                                            <td>₹{order.grandTotal}</td>
                                            <td>
                                                <button className="btn btn-sm btn-primary" style={{ borderRadius: '20px' }} onClick={() => openModal(order)}>View Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </section>

            {/* Modal */}
            {showModal && selectedOrder && (
                <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', paddingTop: '5%' }} onClick={closeModal}>
                    <div className="modal-dialog modal-lg" onClick={e => e.stopPropagation()}>
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Order: {selectedOrder.customOrderId}</h5>
                                <button className="close" onClick={closeModal}>&times;</button>
                            </div>
                            <div className="modal-body" style={{ maxHeight: '500px', overflowY: 'auto' }}>

                                <div className="mb-3">
                                    <h5>Delivery Address</h5>
                                    <p>{getValue(selectedOrder.deliveryAddress || 'N/A')}</p>
                                </div><hr />

                                <div className="mb-3">
                                    <h5>Delivery Status</h5>
                                    <p>Estimated Delivery: {formatDate(selectedOrder.estimatedDeliveryDate)}, Packing Date: {formatDate(selectedOrder.packingDate)}, Shipped Date: {formatDate(selectedOrder.shippedDate)}, Delivered Date: {formatDate(selectedOrder.deliveredDate)}</p>
                                </div>
                                <hr />
                                <h5>Products</h5><hr />
                                {selectedOrder.orderProducts.map((product, index) => (
                                    <div key={index} className="d-flex mb-3 border-bottom pb-2">
                                        <img src={`/upload/img/${product.image}`} alt={product.name} width={80} height={80} className="mr-3" />
                                        <div>
                                            <h6>{product.name}</h6>
                                            <p>Grand Total: ₹{getValue(selectedOrder.grandTotal)}, GST: ₹{getValue(product.gst)}, Packing Fee: ₹{getValue(product.pakingfee)}</p>
                                            <p>Weight: {getValue(product.weight)}g, Quantity: {getValue(product.quantity)}, Price: ₹{getValue(product.price)}, Total: ₹{getValue(product.total)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={closeModal}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default ProductOrdersList;
