import React, { useEffect, useState, useCallback } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const ManageOrders = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();

    const [manageOrders, setManageOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const FetchManageOrders = useCallback(async () => {
        try {
            const response = await axios.post('http://192.168.1.222:3232/nutryCraveDashboard/FetchManageOrders');
            if (response.data.success) {
                setManageOrders(response.data.ManageOrders);
            } else {
                setManageOrders([]);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
            setManageOrders([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        FetchManageOrders();
    }, [FetchManageOrders]);

    // Count calculations
    const totalOrders = manageOrders.length;
    const deliveryOrders = manageOrders.filter(order => order.orderStatus?.toLowerCase() === 'delivered').length;
    const holdOrders = manageOrders.filter(order => order.orderStatus?.toLowerCase() === 'hold').length;
    const failedOrders = manageOrders.filter(order => order.paymentStatus?.toLowerCase() === 'failed').length;

    const renderCardCount = (title, count, iconClass, colorClass) => (
        <div className="col-lg-3 col-md-6 mb-4">
            <div className="card">
                <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                        <span className="fw-semibold d-block mb-1">{title}</span>
                        <h3 className={`card-title mb-2 text-${colorClass}`}>{loading ? 'Loading...' : count}</h3>
                    </div>
                    <div className={`menu-icon tf-icons text-${colorClass}`}>
                        <i className={iconClass} style={{ fontSize: '2rem' }}></i>
                    </div>
                </div>
            </div>
        </div>
    );

    // Function to update order status (hold/unhold)
    const updateOrderStatus = async (id, newStatus) => {
        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveDashboard/updateOrderStatus', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    _id: id,
                    orderStatus: newStatus,
                    modified_by: userInfo.email
                })
            });

            const data = await response.json();
            if (data.success) {
                await Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Order updated successfully',
                    timer: 2000,
                    showConfirmButton: false,
                });

                FetchManageOrders();
            } else {
                Swal.fire('Failed', data.message || 'Could not update order.', 'error');
            }
        } catch (error) {
            console.error(error);
            Swal.fire('Error', 'Server error occurred.', 'error');
        }
    };

    return (
        <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                <Sidebar />
                <div className="layout-page">
                    <Header userInfo={userInfo} handleLogout={handleLogout} />
                    <div className="content-wrapper">
                        <div className="container-xxl flex-grow-1 container-p-y">
                            <h4 className="fw-bold py-3 mb-4">
                                <span className="text-muted fw-light">Nutry Crave /</span> Manage Orders
                            </h4>

                            {/* Summary Cards */}
                            <div className="row">
                                {renderCardCount('Total Orders', totalOrders, 'bx bx-package', 'primary')}        {/* Blue */}
                                {renderCardCount('Delivery Orders', deliveryOrders, 'bx bx-check-shield	', 'success')}    {/* Green */}
                                {renderCardCount('Payment Failed Orders', failedOrders, 'bx bx-x-circle', 'danger')} {/* Red */}
                                {renderCardCount('Hold Orders', holdOrders, 'bx bx-pause-circle', 'dark')}       {/* Black */}
                            </div>

                            {/* Orders Table */}
                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">Manage Orders</h5>
                                </div>

                                <div className="table-responsive text-nowrap">
                                    <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                        <table className="table table-hover mb-0">
                                            <thead className="table-light" style={{ position: 'sticky', top: 0, zIndex: 1, background: '#fff', textAlign: 'center' }}>
                                                <tr>
                                                    <th>S.No</th>
                                                    <th>Order ID</th>
                                                    <th>Price</th>
                                                    <th>Payment Status</th>
                                                    <th>Order Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody style={{ textAlign: 'center' }}>
                                                {loading ? (
                                                    <tr>
                                                        <td colSpan="7">Loading...</td>
                                                    </tr>
                                                ) : manageOrders.length > 0 ? (
                                                    manageOrders.slice().reverse().map((order, index) => (
                                                        <tr key={order._id}>
                                                            <td>{index + 1}</td>
                                                            <td>{order.customOrderId}</td>
                                                            <td>₹{order.grandTotal}</td>

                                                            {/* Payment Status Badge */}
                                                            <td>
                                                                <span className={`badge me-1 ${order.paymentStatus.toLowerCase() === 'completed' ? 'bg-label-success' :
                                                                    order.paymentStatus.toLowerCase() === 'failed' ? 'bg-label-danger' :
                                                                        order.paymentStatus.toLowerCase() === 'pending' ? 'bg-label-warning' :
                                                                            order.paymentStatus.toLowerCase() === 'hold' ? 'bg-label-dark' :
                                                                                'bg-label-secondary'
                                                                    }`}>
                                                                    {order.paymentStatus}
                                                                </span>
                                                            </td>

                                                            {/* Order Status Badge */}
                                                            <td>
                                                                <span className={`badge me-1 ${order.orderStatus.toLowerCase() === 'delivered' ? 'bg-label-success' :
                                                                    order.orderStatus.toLowerCase() === 'failed' ? 'bg-label-danger' :
                                                                        order.orderStatus.toLowerCase() === 'pending' ? 'bg-label-warning' :
                                                                            order.orderStatus.toLowerCase() === 'hold' ? 'bg-label-dark' :
                                                                                'bg-label-secondary'
                                                                    }`}>
                                                                    {order.orderStatus}
                                                                </span>
                                                            </td>

                                                            {/* Action Buttons */}
                                                            <td>
                                                                {/* Update Button - Disabled if payment failed */}
                                                                <button
                                                                    className="btn btn-sm btn-primary me-2"
                                                                    onClick={() => navigate(`/admin/order-tracking`, { state: { order } })}
                                                                    //  navigate('/order-tracking', {state: {order: someOrder } });

                                                                    disabled={order.paymentStatus.toLowerCase() === 'failed' || order.orderStatus.toLowerCase() === 'delivered' || order.orderStatus.toLowerCase() === 'hold'}
                                                                >
                                                                    Update Tracking
                                                                </button>

                                                                {/* Hold/Unhold Button - Disabled if payment failed */}
                                                                <button
                                                                    className={`btn btn-sm ${order.orderStatus.toLowerCase() === 'hold' ? 'btn-warning' : 'btn-dark'}`}
                                                                    onClick={() =>
                                                                        updateOrderStatus(
                                                                            order._id,
                                                                            order.orderStatus.toLowerCase() === 'hold' ? 'pending' : 'hold'
                                                                        )
                                                                    } disabled={order.paymentStatus.toLowerCase() === 'failed' || order.orderStatus.toLowerCase() === 'delivered'}
                                                                >
                                                                    {order.orderStatus.toLowerCase() === 'hold' ? 'Unhold' : 'Hold'}
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="7">No data found.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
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

export default ManageOrders;
