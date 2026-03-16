import React, { useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const UserMessage = ({ userInfo, handleLogout }) => {
    const [userMessages, setUserMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch user messages on load
    useEffect(() => {
        const fetchUserMessages = async () => {
            try {
                const response = await axios.post('http://192.168.1.222:3232/nutryCraveDashboard/FetchUserMessage');
                if (response.data.success) {
                    setUserMessages(response.data.UserMessage); // UserMessages = user messages from backend
                } else {
                    setUserMessages([]);
                }
            } catch (error) {
                console.error("Error fetching user messages:", error);
                setUserMessages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchUserMessages();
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
                                <span className="text-muted fw-light">Nutry Crave /</span> User Message
                            </h4>

                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">User Message</h5>
                                </div>

                                <div className="table-responsive text-nowrap">
                                    <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                        <table className="table table-hover mb-0">
                                            <thead className="table-light" style={{ position: 'sticky', top: 0, zIndex: 1, background: '#fff', textAlign: 'center' }}>
                                                <tr>
                                                    <th>S.No</th>
                                                    <th>Name</th>
                                                    <th>Email</th>
                                                    <th>Subject</th>
                                                    <th>Message</th>
                                                </tr>
                                            </thead>
                                            <tbody style={{ textAlign: 'center' }}>
                                                {userMessages && userMessages.length > 0 ? (
                                                    userMessages.slice().reverse().map((msg, index) => (
                                                        <tr key={msg._id}>
                                                            <td>{index + 1}</td>
                                                            <td>{msg.name}</td>
                                                            <td>{msg.email}</td>
                                                            <td>{msg.subject}</td>
                                                            <td>{msg.message}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="5">No data found.</td>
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

export default UserMessage;
