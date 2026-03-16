import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import Swal from 'sweetalert2';

const OrderTracking = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();

    const { state } = useLocation();
    const order = state?.order;

    console.log(order);

    const styles = {
        body: {
            fontFamily: "'Open Sans', serif",
            padding: '20px',
        },
        card: {
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0,
            wordWrap: 'break-word',
            backgroundColor: '#fff',
            backgroundClip: 'border-box',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: '0.10rem',
        },
        cardHeader: {
            padding: '0.75rem 1.25rem',
            marginBottom: 0,
            backgroundColor: '#fff',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: 'calc(0.37rem - 1px) calc(0.37rem - 1px) 0 0',
            fontWeight: 'bold',
        },
        row: {
            display: 'flex',
            flexWrap: 'wrap',
        },
        col: {
            flex: '1',
            padding: '10px',
        },
        track: {
            position: 'relative',
            backgroundColor: '#ddd',
            height: '7px',
            display: 'flex',
            marginBottom: '60px',
            marginTop: '50px',
        },
        step: {
            flexGrow: 1,
            width: '25%',
            marginTop: '-18px',
            textAlign: 'center',
            position: 'relative',
        },
        stepBefore: {
            height: '7px',
            position: 'absolute',
            content: '""',
            width: '100%',
            left: 0,
            top: '18px',
        },
        stepActiveBefore: {
          //  background: 'green',
        },
        icon: {
            display: 'inline-block',
            width: '40px',
            height: '40px',
            lineHeight: '40px',
            position: 'relative',
            borderRadius: '100%',
            background: '#ddd',
        },
        iconActive: {
            background: 'green',
            color: '#fff',
        },
        text: {
            display: 'block',
            marginTop: '7px',
        },
        textActive: {
            fontWeight: '400',
            color: '#000',
        },
        itemside: {
            display: 'flex',
            width: '100%',
            marginBottom: '15px',
        },
        aside: {
            flexShrink: 0,
        },
        imgSm: {
            width: '80px',
            height: '80px',
            padding: '7px',
            border: '1px solid #ddd',
        },
        info: {
            paddingLeft: '15px',
            paddingRight: '7px',
        },
        title: {
            display: 'block',
            marginBottom: '5px',
            color: '#212529',
        },
        btnWarning: {
            color: '#fff',
            backgroundColor: 'green', // Changed from red
            borderColor: 'green',
            borderRadius: '1px',
            padding: '10px 20px',
            textDecoration: 'none',
            display: 'inline-block',
        },
        /** Media Query for Mobile **/
        '@media (max-width: 600px)': {
            row: {
                flexDirection: 'column',
            },
            col: {
                flex: '1 1 100%',
                padding: '8px',
            },
            step: {
                paddingTop: '45px',
            },
        },
    };

    const today = new Date().toISOString().split("T")[0];

    const formatDate = (isoString) => (isoString ? isoString.split("T")[0] : "");

    const [orders, setOrder] = useState({
        estimatedDeliveryDate: "",
        packingDate: "",
        shippedDate: "",
        deliveredDate: "",
    });

    useEffect(() => {
        if (order) {
            setOrder({
                estimatedDeliveryDate: formatDate(order.estimatedDeliveryDate),
                packingDate: formatDate(order.packingDate),
                shippedDate: formatDate(order.shippedDate),
                deliveredDate: formatDate(order.deliveredDate),
            });
        }
    }, [order]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setOrder((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const addTimeToDate = (dateStr) => {
        const date = new Date(dateStr);
        const now = new Date();
        date.setHours(now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());
        return date.toISOString();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!orders.estimatedDeliveryDate) {
            return Swal.fire({
                title: "Error!",
                text: "Estimated Delivery Date is required!",
                icon: "error",
                timer: 5000,
                showConfirmButton: false,
            });
        }

        const payload = {
            customOrderId: order?.customOrderId,
            estimatedDeliveryDate: orders.estimatedDeliveryDate ? addTimeToDate(orders.estimatedDeliveryDate) : "",
            packingDate: orders.packingDate ? addTimeToDate(orders.packingDate) : "",
            shippedDate: orders.shippedDate ? addTimeToDate(orders.shippedDate) : "",
            deliveredDate: orders.deliveredDate ? addTimeToDate(orders.deliveredDate) : "",
            modified_by: "admin", // Make sure this matches backend expectations
        };

        try {
            const response = await fetch("http://192.168.1.222:3232/nutryCraveDashboard/updateOrderTracking", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (response.ok) {
                Swal.fire({
                    title: "Success!",
                    text: result.message,
                    icon: "success",
                    timer: 3000,
                    showConfirmButton: false,
                }).then(() => {
                    navigate("/admin/manage-orders"); // ✅ Redirect here
                });
            } else {
                Swal.fire({
                    title: "Error!",
                    text: result.message || "Failed to update order tracking details!",
                    icon: "error",
                    confirmButtonText: "OK",
                });
            }
        } catch (error) {
            Swal.fire({
                title: "Error!",
                text: "An error occurred while updating order tracking details!",
                icon: "error",
                confirmButtonText: "OK",
            });
        }
    };
    
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

    useEffect(() => {
        if (
            orders.estimatedDeliveryDate &&
            orders.packingDate &&
            orders.shippedDate &&
            orders.deliveredDate
        ) {
            setIsSubmitDisabled(true);
        } else {
            setIsSubmitDisabled(false);
        }
    }, [orders]);
    
    useEffect(() => {
        const hasChanged =
            formatDate(order?.estimatedDeliveryDate) !== orders.estimatedDeliveryDate ||
            formatDate(order?.packingDate) !== orders.packingDate ||
            formatDate(order?.shippedDate) !== orders.shippedDate ||
            formatDate(order?.deliveredDate) !== orders.deliveredDate;

        setIsSubmitDisabled(!hasChanged); // Disable button if no changes
    }, [orders, order]);
    
    return (
        <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                <Sidebar />
                <div className="layout-page">
                    <Header userInfo={userInfo} handleLogout={handleLogout} />
                    <div className="content-wrapper">
                        <div className="container-xxl flex-grow-1 container-p-y">
                            <h4 className="fw-bold py-3 mb-4">
                                <span className="text-muted fw-light">Nutry Crave /</span> Order Tracking
                            </h4>

                            {/* Orders Table */}
                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">Order ID: {order.customOrderId}</h5>
                                    <button
                                        type="button"
                                        className="btn btn-outline-primary"
                                        onClick={() => navigate('/admin/manage-orders')}
                                    >
                                        <i className="bx bx-arrow-back me-1"></i> Back
                                    </button>
                                </div>

                                <div className="table-responsive text-nowrap">
                                    <div style={styles.body}>
                                        <div style={styles.container}>
                                            <article style={styles.card}>
                                                <div style={{ padding: '20px' }}>
                                                    <article style={styles.card}>
                                                        <div style={{ ...styles.row, padding: '15px' }}>
                                                            <div style={styles.col}>
                                                                <strong>Estimated Delivery time:</strong><br />
                                                                {order?.estimatedDeliveryDate ? new Date(order.estimatedDeliveryDate).toDateString() : 'N/A'}
                                                            </div>
                                                            <div style={styles.col}>
                                                                <strong>Delivery Address:</strong><br />
                                                                {order?.deliveryAddress
                                                                    ? (
                                                                        <>
                                                                            {`${order.deliveryAddress}`}
                                                                        </>
                                                                    )
                                                                    : 'N/A'}
                                                            </div>
                                                            <div style={styles.col}>
                                                                <strong>Order Status:</strong><br />
                                                                <span
                                                                    className={`badge me-1 ${order?.orderStatus?.toLowerCase() === 'delivered'
                                                                            ? 'bg-label-success'
                                                                            : order?.orderStatus?.toLowerCase() === 'failed'
                                                                                ? 'bg-label-danger'
                                                                                : order?.orderStatus?.toLowerCase() === 'pending'
                                                                                    ? 'bg-label-warning'
                                                                                    : order?.orderStatus?.toLowerCase() === 'hold'
                                                                                        ? 'bg-label-dark'
                                                                                        : 'bg-label-secondary'
                                                                        }`}
                                                                >
                                                                    {order?.orderStatus || 'N/A'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </article>

                                                    <div style={styles.track}>
                                                        <div style={styles.step}>
                                                            <div style={{ ...styles.icon, ...(orders?.estimatedDeliveryDate ? styles.iconActive : {}) }}>
                                                                <i className="fa fa-check" />
                                                            </div>
                                                            <span style={{ ...styles.text, ...(orders?.estimatedDeliveryDate ? styles.textActive : {}) }}>
                                                                Order Confirmed
                                                                <br />
                                                                <small style={{ fontSize: '12px', color: '#888' }}>
                                                                    {orders?.estimatedDeliveryDate ? new Date(orders.estimatedDeliveryDate).toLocaleDateString() : 'N/A'}
                                                                </small>
                                                            </span>
                                                            <div style={{ ...styles.stepBefore, ...(orders?.estimatedDeliveryDate ? styles.stepActiveBefore : {}) }} />
                                                        </div>

                                                        <div style={styles.step}>
                                                            <div style={{ ...styles.icon, ...(orders?.packingDate ? styles.iconActive : {}) }}>
                                                                <i className="fa fa-user" />
                                                            </div>
                                                            <span style={{ ...styles.text, ...(orders?.packingDate ? styles.textActive : {}) }}>
                                                                Packing
                                                                <br />
                                                                <small style={{ fontSize: '12px', color: '#888' }}>
                                                                    {orders?.packingDate ? new Date(orders.packingDate).toLocaleDateString() : 'N/A'}
                                                                </small>
                                                            </span>
                                                            <div style={{ ...styles.stepBefore, ...(orders?.packingDate ? styles.stepActiveBefore : {}) }} />
                                                        </div>

                                                        <div style={styles.step}>
                                                            <div style={{ ...styles.icon, ...(orders?.shippedDate ? styles.iconActive : {}) }}>
                                                                <i className="fa fa-truck" />
                                                            </div>
                                                            <span style={{ ...styles.text, ...(orders?.shippedDate ? styles.textActive : {}) }}>
                                                                Shipping
                                                                <br />
                                                                <small style={{ fontSize: '12px', color: '#888' }}>
                                                                    {orders?.shippedDate ? new Date(orders.shippedDate).toLocaleDateString() : 'N/A'}
                                                                </small>
                                                            </span>
                                                            <div style={{ ...styles.stepBefore, ...(orders?.shippedDate ? styles.stepActiveBefore : {}) }} />
                                                        </div>

                                                        <div style={styles.step}>
                                                            <div style={{ ...styles.icon, ...(orders?.deliveredDate ? styles.iconActive : {}) }}>
                                                                <i className="fa fa-cart-arrow-down" />
                                                            </div>
                                                            <span style={{ ...styles.text, ...(orders?.deliveredDate ? styles.textActive : {}) }}>
                                                                Delivered
                                                                <br />
                                                                <small style={{ fontSize: '12px', color: '#888' }}>
                                                                    {orders?.deliveredDate ? new Date(orders.deliveredDate).toLocaleDateString() : 'N/A'}
                                                                </small>
                                                            </span>
                                                            <div style={{ ...styles.stepBefore, ...(orders?.deliveredDate ? styles.stepActiveBefore : {}) }} />
                                                        </div>
                                                    </div>


                                                    <br /> <hr />
                                                    
                                                    <ul style={styles.row}>
                                                        {order.orderProducts.map((product, idx) => (
                                                            <li key={idx} style={{ flex: '0 0 33.3333%', listStyle: 'none' }}>
                                                                <figure style={styles.itemside}>
                                                                    <div style={styles.aside}>
                                                                        <img
                                                                            src={`/upload/img/${product.image}`}
                                                                            style={styles.imgSm}
                                                                            alt={product.name}
                                                                        />
                                                                    </div>
                                                                    <figcaption style={styles.info}>
                                                                        <p style={styles.title}>Name: {product.name}</p>
                                                                        <span>Price: ₹{product.price}</span><br />
                                                                        <span>Quantity: {product.quantity}</span><br />
                                                                        <span>Weight: {product.weight}g</span>
                                                                    </figcaption>
                                                                </figure>
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    <hr />

                                                    <div className="container mt-4">
                                                        <hr className="lg:mb-10 lg:mt-6" style={{ color: "green" }} />
                                                        <h3 className="mb-3 text-center">Order Tracking</h3>
                                                        <form onSubmit={handleSubmit}>
                                                            <div className="row">
                                                                {[
                                                                    {
                                                                        label: "Estimated Delivery Date",
                                                                        name: "estimatedDeliveryDate",
                                                                        required: true,
                                                                    },
                                                                    {
                                                                        label: "Order Packing",
                                                                        name: "packingDate",
                                                                        required: false,
                                                                        disabled: !orders.estimatedDeliveryDate,
                                                                    },
                                                                    {
                                                                        label: "Order Shipped",
                                                                        name: "shippedDate",
                                                                        required: false,
                                                                        disabled: !orders.packingDate,
                                                                    },
                                                                    {
                                                                        label: "Order Delivered",
                                                                        name: "deliveredDate",
                                                                        required: false,
                                                                        disabled: !orders.shippedDate,
                                                                    },
                                                                ].map((item, index) => (
                                                                    <div className="col-md-6 col-12 mb-3" key={index}>
                                                                        <div className="card p-3 shadow-sm">
                                                                            <label className="form-label fw-bold">{item.label}</label>

                                                                            {/* Show N/A if no existing date and allow update */}
                                                                            {!order?.[item.name] ? (
                                                                                <>
                                                                                    <input
                                                                                        type="date"
                                                                                        name={item.name}
                                                                                        className="form-control"
                                                                                        min={item.name === "estimatedDeliveryDate" ? today : undefined}
                                                                                        value={orders[item.name] || ""}
                                                                                        onChange={handleChange}
                                                                                        required={item.required}
                                                                                        disabled={item.disabled}
                                                                                    />
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <div className="mb-2 text-muted">Current: {formatDate(order[item.name])}</div>
                                                                                    <input
                                                                                        type="date"
                                                                                        name={item.name}
                                                                                        className="form-control"
                                                                                        min={item.name === "estimatedDeliveryDate" ? today : undefined}
                                                                                        value={orders[item.name] || ""}
                                                                                        onChange={handleChange}
                                                                                        required={item.required}
                                                                                        disabled={item.disabled}
                                                                                    />
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            <div className="text-center">
                                                                {/* <button type="submit" className="btn btn-success mt-3" disabled={isSubmitDisabled}>
                                                                    Submit
                                                                </button> */}
                                                                <button
                                                                    type="submit"
                                                                    className="btn btn-success mt-3"
                                                                    disabled={isSubmitDisabled}
                                                                    title={isSubmitDisabled ? "No changes detected" : "Submit changes"}
                                                                >
                                                                    Submit
                                                                </button>
                                                            </div>
                                                        </form>
                                                    </div>

                                                </div>
                                            </article>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;