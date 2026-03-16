import React, { useState } from 'react';
import Swal from 'sweetalert2';

const LoginRegister = ({ handleLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validatePassword = (password) => {
        return /^\d{4}$/.test(password); // 4 digit number only
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateEmail(email)) {
            Swal.fire('Invalid Email', 'Please enter a valid email address.', 'error');
            return;
        }

        if (!validatePassword(password)) {
            Swal.fire('Invalid Password', 'Password must be exactly 4 digits (numbers only).', 'error');
            return;
        }

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveDashboard/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                Swal.fire('Success', data.message || 'Login successful!', 'success');
                // Optional: Redirect or take action
                handleLogin(data);

            } else {
                Swal.fire('Login Failed', data.message || 'Invalid credentials.', 'error');
            }
        } catch (error) {
            Swal.fire('Error', 'Server error. Please try again later.', 'error');
        }
    };

    return (
        <div className="container-xxl">
            <div className="authentication-wrapper authentication-basic container-p-y">
                <div className="authentication-inner">
                    <div className="card">
                        <div className="card-body">
                            <div className="app-brand justify-content-center">
                                <span className="app-brand-text demo text-body fw-bolder">Nutry Crave</span>
                            </div>

                            <h4 className="mb-2">Welcome to Nutry Crave! 👋</h4>

                            <form onSubmit={handleSubmit} className="mb-3">
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoFocus
                                    />
                                </div>

                                <div className="mb-3 form-password-toggle">
                                    <label className="form-label" htmlFor="password">Password</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="password"
                                        placeholder="4-digit password"
                                        maxLength="4"
                                        inputMode="numeric"
                                        pattern="\d*"
                                        value={password}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^\d{0,4}$/.test(val)) setPassword(val);
                                        }}
                                    />
                                </div>

                                <div className="mb-3">
                                    <button className="btn btn-primary d-grid w-100" type="submit">
                                        Sign in
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginRegister;
