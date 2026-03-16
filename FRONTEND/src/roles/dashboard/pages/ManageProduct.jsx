import React, { useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import { Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ManageProduct = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch products on load
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.post('http://192.168.1.222:3232/nutryCraveDashboard/FetchProducts');
                if (response.data.success) {
                    setProducts(response.data.products);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                <Sidebar />
                <div className="layout-page">
                    <Header userInfo={userInfo} handleLogout={handleLogout} />
                    <div className="content-wrapper">
                        <div className="container-xxl flex-grow-1 container-p-y">
                            <h4 className="fw-bold py-3 mb-4">
                                <span className="text-muted fw-light">Nutry Crave /</span> Manage Product
                            </h4>

                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">Product List</h5>
                                    <button
                                        type="button"
                                        className="btn btn-outline-primary"
                                        onClick={() => navigate('/admin/create-manage-product')}
                                    >
                                        Create
                                    </button>
                                </div>
                                <div className="table-responsive text-nowrap">
                                    <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                        <table className="table table-hover mb-0">
                                            <thead className="table-light" style={{ position: 'sticky', top: 0, zIndex: 1, background: '#fff', textAlign: 'center' }}>
                                                <tr>
                                                    <th>S.No</th>
                                                    <th>Product Name</th>
                                                    <th>Price</th>
                                                    <th>Quantity</th>
                                                    <th>Weight (g)</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody style={{ textAlign: 'center' }}>
                                                {products && products.length > 0 ? (
                                                    products.slice().reverse().map((product, index) => (
                                                        <tr key={product._id}>
                                                            <td>{index + 1}</td>
                                                            <td><strong>{product.name}</strong></td>
                                                            <td>{product.price}</td>
                                                            <td>{product.quantity}</td>
                                                            <td>{product.weight}g</td>
                                                            <td>
                                                                <span className={`badge ${product.status ? 'bg-label-success' : 'bg-label-danger'} me-1`}>
                                                                    {product.status ? 'Active' : 'Deactive'}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <div className="dropdown">
                                                                    <button type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                                        <i className="bx bx-dots-vertical-rounded"></i>
                                                                    </button>
                                                                    <div className="dropdown-menu">
                                                                        {/* <Link className="dropdown-item" to="/admin/create-manage-product">
                                                                            <i className="bx bx-pen me-1"></i> Create
                                                                        </Link> */}
                                                                        <button
                                                                            className="dropdown-item"
                                                                            onClick={() => navigate(`/admin/edit-manage-product`, { state: { product } })}
                                                                        >
                                                                            <i className="bx bx-edit-alt me-1"></i> View/Edit
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="6">No data found.</td>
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

export default ManageProduct;
