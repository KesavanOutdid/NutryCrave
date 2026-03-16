import React, { useRef, useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import axios from "axios";

const LoginRegister = ({ userInfo, handleLogout, handleLogin }) => {

    const heroRef = useRef(null);
    const [isLogin, setIsLogin] = useState(true);

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    useEffect(() => {
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === 'phone') {
            value = value.replace(/\D/g, '').replace(/^[0-5]+/, '');
            if (value.length > 10) value = value.slice(0, 10);
        }

        if (name === 'password') {
            if (!isLogin && value.length > 4) value = value.slice(0, 4);
        }

        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, phone, password } = form;

        if (!email || !password || (!isLogin && (!name || !phone))) {
            Swal.fire('Validation Error', 'Please fill all required fields.', 'error');
            return;
        }

        if (!isLogin) {
            if (password.length < 4) {
                Swal.fire('Invalid Password', 'Password must be exactly 4 digits.', 'error');
                return;
            }

            if (phone.length < 10) {
                Swal.fire('Invalid Phone', 'Phone number must be 10 digits.', 'error');
                return;
            }
        }

        try {
            const url = isLogin
                ? 'http://192.168.1.222:3232/nutryCraveWebsite/login'
                : 'http://192.168.1.222:3232/nutryCraveWebsite/register';

            const payload = isLogin
                ? { email, password: parseInt(password) }
                : { name, email, phone: parseInt(phone), password: parseInt(password) };

            const response = await axios.post(url, payload);
            const data = response.data; // Use this instead
            
            if (response.status === 200) {
                Swal.fire('Success', response.data.message || 'Login successful', 'success').then(() => {
                    if (isLogin) {
                        // Call a function to store user session details
                        handleLogin(data); // You pass user_id, email, name, role, etc.
                        setForm({
                            email: '',
                            password: ''
                        });
                    } else {
                        // After registration, switch to login view
                        setIsLogin(true);
                        setForm({
                            name: '',
                            email: '',
                            phone: '',
                            password: ''
                        });
                    }
                });
            } else {
                Swal.fire('Error', response.data.message || 'Registration failed', 'error');
            }
        } catch (err) {
            Swal.fire('Server Error', err?.response?.data?.message || 'Failed to connect to server.', 'error');
        }
    };

    // Email validation
    const sanitizeEmail = (value) => {
        // Remove spaces and keep only valid characters for an email
        const noSpaces = value.replace(/\s/g, "");
        const validChars = noSpaces.replace(/[^a-zA-Z0-9@.]/g, ""); // Allow letters, digits, @, ., _, and -

        // Convert to lowercase
        const lowerCaseEmail = validChars.toLowerCase();

        // Handle multiple @ symbols by keeping only the first part of the email
        const atIndex = lowerCaseEmail.indexOf("@");
        if (atIndex !== -1) {
            const firstPart = lowerCaseEmail.slice(0, atIndex + 1); // Include first '@'
            const domainPart = lowerCaseEmail.slice(atIndex + 1).replace(/@/g, ""); // Remove additional '@'
            const sanitizedEmail = `${firstPart}${domainPart}`;

            // Limit the email address to 30 characters
            return sanitizedEmail.slice(0, 30);
        }

        // No @ symbol: Limit to 30 characters and return
        return lowerCaseEmail.slice(0, 30);
    };
    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container text-center">
                    <h2>Login/Register</h2>
                    <div className="breadcrumb__option">
                        <a href="/">Home</a><span>Login/Register</span>
                    </div>
                </div>
            </section>

            <section className="from-blog spad">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <div className="checkout__form devBorder p-4">
                                <h4 className="text-center mb-4">{isLogin ? 'Login' : 'Register'}</h4>
                                <form onSubmit={handleSubmit}>
                                    {!isLogin && (
                                        <>
                                            <div className="mb-3">
                                                <input type="text" className="form-control devBorder" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
                                            </div>
                                            <div className="mb-3">
                                                <input type="text" className="form-control devBorder" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
                                            </div>
                                        </>
                                    )}
                                    <div className="mb-3">
                                        <input
                                            type="email"
                                            className="form-control devBorder"
                                            name="email"
                                            placeholder="Email"
                                            value={form.email}
                                            required
                                            onChange={(e) =>
                                                handleChange({
                                                    target: {
                                                        name: "email",
                                                        value: sanitizeEmail(e.target.value),
                                                    },
                                                })
                                            }
                                        />                                    </div>
                                    <div className="mb-3">
                                        <input type="password" className="form-control devBorder" name="password" maxLength={4} minLength={4} placeholder="Password" value={form.password} onChange={handleChange} required />
                                    </div>
                                    <button type="submit" className="site-btn w-100 devBorder">{isLogin ? 'Login' : 'Register'}</button>
                                </form>
                                <div className="text-center mt-3">
                                    <button
                                        type="button"
                                        className="btn btn-link p-0"
                                        onClick={() => setIsLogin(!isLogin)}
                                    >
                                        {isLogin ? 'New user? Register here' : 'Already have an account? Login'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LoginRegister;
