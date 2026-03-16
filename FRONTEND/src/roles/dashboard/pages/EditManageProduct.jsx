import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import Swal from 'sweetalert2';

const EditManageProduct = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const product = state?.product;

    const [formData, setFormData] = useState({
        product_id: product?.product_id || '',
        name: product?.name || '',
        quantity: product?.quantity || '',
        price: product?.price || '',
        gst: product?.gst || '',
        discount: product?.discount || '',
        pakingfee: product?.pakingfee || '',
        product_type: product?.product_type || '',
        weight: product?.weight || '',
        description: product?.description || '',
        information: product?.information || '',
        status: product?.status || false,
        main_img: product?.main_img ||null,
        sub_img_1: product?.sub_img_1 || null,
        sub_img_2: product?.sub_img_2 || null,
        sub_img_3: product?.sub_img_3 || null,
        sub_img_4: product?.sub_img_4 || null,
        product_specifications: product?.product_specifications || null,
    });

    const [loading, setLoading] = useState(false);

    // Handle text/number inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Handle file inputs
    const handleFileChange = (e) => {
        const { name, files } = e.target;
        setFormData(prev => ({ ...prev, [name]: files[0] }));
    };

    // handle Product Type Change
    const handleProductTypeChange = (e) => {
        setFormData(prev => ({ ...prev, product_type: e.target.value }));
    };    

    // Handle status select (convert string to boolean)
    const handleStatusChange = (e) => {
        setFormData(prev => ({ ...prev, status: e.target.value === 'true' }));
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();

            // Append form fields except files (which are already in formData keys with File objects)
            for (const [key, value] of Object.entries(formData)) {
                // For files, append only if not null
                if (
                    key === 'main_img' ||
                    key === 'sub_img_1' ||
                    key === 'sub_img_2' ||
                    key === 'sub_img_3' ||
                    key === 'sub_img_4' ||
                    key === 'product_specifications'
                ) {
                    if (value) data.append(key, value);
                } else if (key === 'status') {
                    // Convert boolean to string "true" or "false"
                    data.append(key, value ? 'true' : 'false');
                } else {
                    data.append(key, value);
                }
            }

            // Append MongoDB _id separately
            if (product?._id) {
                data.append('_id', product._id);
            }

            const response = await axios.post(
                'http://192.168.1.222:3232/nutryCraveDashboard/UpdateProduct',
                data,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            if (response.data.success) {
                await Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Product updated successfully',
                    timer: 2000,
                    showConfirmButton: false,
                });
                navigate('/admin/manage-product');
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Failed',
                    text: response.data.message || 'Failed to update product',
                });
            }
        } catch (error) {
            console.error('Update error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'An error occurred while updating the product',
            });
        } finally {
            setLoading(false);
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
                                <span className="text-muted fw-light">Nutry Crave /</span> Edit Product
                            </h4>

                            <div className="card">
                                <form onSubmit={handleSubmit}>
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0">Edit Product</h5>
                                        <button
                                            type="button"
                                            className="btn btn-outline-primary"
                                            onClick={() => navigate('/admin/manage-product')}
                                        >
                                            <i className="bx bx-arrow-back me-1"></i> Back
                                        </button>
                                    </div>

                                    <div className="card-body">
                                        {/* Form fields */}
                                        <div className="row mb-3">
                                            <div className="col-md-3">
                                                <label>Product Name *</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Quantity *</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="quantity"
                                                    value={formData.quantity}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Price *</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="price"
                                                    value={formData.price}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Weight (g)</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="weight"
                                                    value={formData.weight}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="row mb-3">
                                            <div className="col-md-3">
                                                <label>GST (%)</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="gst"
                                                    value={formData.gst}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Discount (%)</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="discount"
                                                    value={formData.discount}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Packing Fee</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="pakingfee"
                                                    value={formData.pakingfee}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div className="col-md-3">
                                                <label>Product Type</label>
                                                <select
                                                    className="form-control"
                                                    name="product_type"
                                                    value={formData.product_type}
                                                    onChange={handleProductTypeChange}
                                                >
                                                    <option value="Latest Products">Latest Products</option>
                                                    <option value="Top Rated Products">Top Rated Products</option>
                                                    <option value="Review Products">Review Products</option>
                                                </select>
                                            </div>
                                            <div className="col-md-3">
                                                <label>Status</label>
                                                <select
                                                    className="form-control"
                                                    name="status"
                                                    value={formData.status.toString()}
                                                    onChange={handleStatusChange}
                                                >
                                                    <option value="true">Active</option>
                                                    <option value="false">Deactive</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* File Uploads */}
                                        <div className="row mb-3">
                                            {[
                                                { key: 'main_img', label: 'Main Image', src: product?.dp },
                                                { key: 'sub_img_1', label: 'Sub Image 1', src: product?.sub_img_1 },
                                                { key: 'sub_img_2', label: 'Sub Image 2', src: product?.sub_img_2 },
                                                { key: 'sub_img_3', label: 'Sub Image 3', src: product?.sub_img_3 },
                                                { key: 'sub_img_4', label: 'Sub Image 4', src: product?.sub_img_4 },
                                            ].map(({ key, label, src }) => (
                                                <div className="col-md-3 mb-3" key={key}>
                                                    <label>{label}</label>
                                                    {src && (
                                                        <div className="mb-2">
                                                            <img
                                                                src={`/upload/img/${src}`}
                                                                alt={label}
                                                                style={{
                                                                    width: '100%',
                                                                    height:'100%',
                                                                    maxHeight: '150px',
                                                                    objectFit: 'contain',
                                                                    borderRadius: '4px',
                                                                    border: '1px solid #ccc',
                                                                }}
                                                            />
                                                        </div>
                                                    )}
                                                    <input
                                                        type="file"
                                                        accept="image/png, image/jpg, image/jpeg"
                                                        className="form-control"
                                                        name={key}
                                                        onChange={handleFileChange}
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        <div className="col-md-3 mb-3">
                                            <label>Product Specification (PDF)</label>
                                            {product?.product_specifications && (
                                                <div className="mb-2">
                                                    <a
                                                        href={`/upload/pdf/${product.product_specifications}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-outline-info btn-sm"
                                                    >
                                                        View Current PDF
                                                    </a>
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="application/pdf"
                                                className="form-control"
                                                name="product_specifications"
                                                onChange={handleFileChange}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label>Description</label>
                                            <textarea
                                                className="form-control"
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                            ></textarea>
                                        </div>

                                        <div className="mb-3">
                                            <label>Information</label>
                                            <textarea
                                                className="form-control"
                                                name="information"
                                                value={formData.information}
                                                onChange={handleInputChange}
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={loading}
                                        >
                                            {loading ? 'Updating...' : 'Update'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditManageProduct;
