import React, { useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

const CreateManageProduct = ({ userInfo, handleLogout }) => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        quantity: '',
        price: '',
        gst: '',
        discount: '',
        pakingfee: '',
        weight: '',
        description: '',
        information: '',
        main_img: null,
        sub_img_1: null,
        sub_img_2: null,
        sub_img_3: null,
        sub_img_4: null,
        product_specifications: null
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        setFormData({ ...formData, [name]: files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requiredFields = ['name', 'quantity', 'price', 'main_img'];
        for (let field of requiredFields) {
            if (!formData[field]) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Validation Error',
                    text: `${field} is required.`,
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false,
                });
                return;
            }
        }

        // Validate positive number fields
        const numericFields = ['quantity', 'price', 'discount', 'pakingfee', 'weight'];
        for (let field of numericFields) {
            const value = formData[field];
            if (value !== '' && (!/^\d+(\.\d+)?$/.test(value) || parseFloat(value) <= 0)) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Validation Error',
                    text: `${field} must be a positive number.`,
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false,
                });
                return;
            }
        }

        setIsSubmitting(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key]) {
                data.append(key, formData[key]);
            }
        });

        try {
            const res = await fetch('http://192.168.1.222:3232/nutryCraveDashboard/CreateProducts', {
                method: 'POST',
                body: data,
            });
            const result = await res.json();
            console.log(result);

            if (res.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Product created successfully!',
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false,
                });

                // Clear form after success
                setFormData("");
                navigate('/admin/manage-product');

                // Optional: you might want to clear file inputs visually too. You can add a `key` prop to the form or inputs for a reset.

            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Failed',
                    text: 'Failed to create product.',
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false,
                });
            }
        } catch (err) {
            console.error('Upload error:', err);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Upload failed.',
                timer: 2000,
                timerProgressBar: true,
                showConfirmButton: false,
            });
        } finally {
            setIsSubmitting(false);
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
                            <h4 className="fw-bold py-3 mb-4"><span className="text-muted fw-light">Nutry Crave /</span> Manage Product</h4>

                            <div className="card">
                                <form onSubmit={handleSubmit}>
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0">Product Create</h5>
                                        <button
                                            type="button"
                                            className="btn btn-outline-primary"
                                            onClick={() => navigate("/admin/manage-product")}
                                        >
                                            <i className="bx bx-arrow-back me-1"></i> Back
                                        </button>
                                    </div>

                                    <div className="card-body">
                                        <div className="row mb-3">
                                            <div className="col-md-3">
                                                <label htmlFor="productName">Product Name *</label>
                                                <input type="text" className="form-control" id="productName" name="name" onChange={handleInputChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="quantity">Quantity *</label>
                                                <input type="number" min="0" step="any" className="form-control" id="quantity" name="quantity" onChange={handleInputChange} required/>
                                             </div>
                                            <div className="col-md-3">
                                                <label htmlFor="price">Price *</label>
                                                <input type="number" min="0" step="any" className="form-control" id="price" name="price" onChange={handleInputChange} required />
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="weight">Weight (g)</label>
                                                <input type="number" min="0" step="any" className="form-control" id="weight" name="weight" onChange={handleInputChange} required/>
                                            </div>
                                        </div>

                                        <div className="row mb-3">
                                            <div className="col-md-3">
                                                <label htmlFor="discount">GST (%)</label>
                                                <input type="number" min="0" step="any" className="form-control" id="gst" name="gst" onChange={handleInputChange} />
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="discount">Discount (%)</label>
                                                <input type="number" min="0" step="any" className="form-control" id="discount" name="discount" onChange={handleInputChange}/>
                                                </div>
                                            <div className="col-md-3">
                                                <label htmlFor="pakingfee">Packing Fee</label>
                                                <input type="number" min="0" step="any" className="form-control" id="pakingfee" name="pakingfee" onChange={handleInputChange}/>
                                                </div>
                                            <div className="col-md-3">
                                                <label htmlFor="main_img">Main Image *</label>
                                                <input type="file" accept="image/png, image/jpg, image/jpeg" className="form-control" id="main_img" name="main_img" onChange={handleFileChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="sub_img_1">Sub Image 1</label>
                                                <input type="file" accept="image/png, image/jpg, image/jpeg" className="form-control" id="sub_img_1" name="sub_img_1" onChange={handleFileChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="sub_img_2">Sub Image 2</label>
                                                <input type="file" accept="image/png, image/jpg, image/jpeg" className="form-control" id="sub_img_2" name="sub_img_2" onChange={handleFileChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="sub_img_3">Sub Image 3</label>
                                                <input type="file" accept="image/png, image/jpg, image/jpeg" className="form-control" id="sub_img_3" name="sub_img_3" onChange={handleFileChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="sub_img_4">Sub Image 4</label>
                                                <input type="file" accept="image/png, image/jpg, image/jpeg" className="form-control" id="sub_img_4" name="sub_img_4" onChange={handleFileChange} required/>
                                            </div>
                                            <div className="col-md-3">
                                                <label htmlFor="pdf">More Description (PDF)</label>
                                                <input type="file" accept="application/pdf" className="form-control" id="product_specifications" name="product_specifications" onChange={handleFileChange} required/>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="description">Description</label>
                                            <textarea className="form-control" id="description" name="description" onChange={handleInputChange} required></textarea>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="information">Information</label>
                                            <textarea className="form-control" id="information" name="information" onChange={handleInputChange} required></textarea>
                                        </div>

                                        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                            {isSubmitting ? 'Sending...' : 'Submit'}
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

export default CreateManageProduct;
