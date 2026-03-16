import React, { useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import Swal from 'sweetalert2';

const Profile = ({ userInfo, handleLogout }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        user_id: '',
        role_id: '',
    });

    const [originalData, setOriginalData] = useState({});
    const [isChanged, setIsChanged] = useState(false);
    const [loading, setLoading] = useState(true);

    // Fetch profile once
    const fetchProfile = async () => {
        try {
            const response = await axios.post('http://192.168.1.222:3232/nutryCraveDashboard/FetchProfile', {
                email: "admin@gmail.com", // replace with userInfo.email if dynamic
            });

            if (response.data.success && response.data.Profile) {
                const user = response.data.Profile;

                const profileData = {
                    name: user.name,
                    email: user.email,
                    password: user.password,
                    phone: user.phone || '',
                    user_id: user.user_id,
                    role_id: user.role_id,
                };

                setFormData(profileData);
                setOriginalData(profileData);
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // Track changes
    useEffect(() => {
        const hasChanged = ['name', 'password', 'phone'].some(
            key => formData[key] !== originalData[key]
        );
        setIsChanged(hasChanged);
    }, [formData, originalData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'phone') {
            // Remove non-digit characters
            let val = value.replace(/\D/g, '');

            // Trim first digit if in [0-5]
            if (val.length > 0 && ['0', '1', '2', '3', '4', '5'].includes(val[0])) {
                val = val.substring(1);
            }

            // Limit to max 10 digits
            if (val.length > 10) {
                val = val.substring(0, 10);
            }

            setFormData(prev => ({
                ...prev,
                phone: val,
            }));

        } else if (name === 'password') {
            // Trim leading zeros
            let val = value.replace(/^0+/, '');
            setFormData(prev => ({
                ...prev,
                password: val,
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    // Validation before update
    const validateInputs = () => {
        const phoneRegex = /^[6-9][0-9]{9}$/;
        const password = formData.password.trim();

        if (!phoneRegex.test(formData.phone)) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Phone Number',
                text: 'Phone must be 10 digits and start with 6-9.',
            });
            return false;
        }

        if (password.length < 4 || password.startsWith('0')) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Password',
                text: 'Password must be at least 4 characters and not start with 0.',
            });
            return false;
        }

        return true;
    };

    const handleUpdate = async () => {
        if (!validateInputs()) return;

        try {
            const payload = {
                ...formData,
                phone: parseInt(formData.phone, 10),
                password: formData.password.trim(),
            };

            const response = await axios.post('http://192.168.1.222:3232/nutryCraveDashboard/UpdateProfile', payload);

            if (response.data.success) {
                fetchProfile(); // Refresh profile data
                Swal.fire({
                    icon: 'success',
                    title: 'Success!',
                    text: 'Profile updated successfully.',
                    confirmButtonColor: '#3085d6'
                });
                setOriginalData({ ...formData });
                setIsChanged(false);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Update Failed',
                    text: 'Something went wrong. Please try again.',
                    confirmButtonColor: '#d33'
                });
            }
        } catch (error) {
            console.error("Update error:", error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Server error or network issue.',
                confirmButtonColor: '#d33'
            });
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
                                <span className="text-muted fw-light">Nutry Crave /</span> Profile
                            </h4>

                            <div className="card p-4">
                                {loading ? (
                                    <p>Loading...</p>
                                ) : (
                                    <div className="row">
                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">Phone</label>
                                            <input
                                                type="text"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="form-control"
                                                maxLength="10"
                                            />
                                        </div>

                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                readOnly
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">Password</label>
                                            <input
                                                type="text"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="col-12">
                                            <button
                                                disabled={!isChanged}
                                                className="btn btn-primary"
                                                onClick={handleUpdate}
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
