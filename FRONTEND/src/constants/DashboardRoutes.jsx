import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "../roles/dashboard/pages/Home";
import LoginRegister from "../roles/dashboard/pages/LoginRegister";
import Swal from 'sweetalert2';
import ManageProduct from "../roles/dashboard/pages/ManageProduct";
import CreateManageProduct from "../roles/dashboard/pages/CreateManageProduct";
import EditManageProduct from "../roles/dashboard/pages/EditManageProduct";
import UserMessage from "../roles/dashboard/pages/UserMessage";
import Profile from "../roles/dashboard/pages/Profile";
import ManageOrders from "../roles/dashboard/pages/ManageOrders";
import OrderTracking from "../roles/dashboard/pages/OrderTracking";

const DashboardRoutes = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true); // new state
    const navigate = useNavigate();

    useEffect(() => {
        const user = sessionStorage.getItem("admin");

        if (user && user !== "undefined") {
            try {
                setUserInfo(JSON.parse(user));
            } catch (err) {
                console.error("Invalid JSON in sessionStorage 'admin'", err);
                sessionStorage.removeItem("admin");
            }
        }

        setIsCheckingAuth(false); // auth check complete
    }, []);
    

    const handleLogin = (data) => {
        if (data?.user) {
            sessionStorage.setItem("admin", JSON.stringify(data.user));
            setUserInfo(data.user);
            setTimeout(() => {
                navigate("/admin/manage-product");
            }, 100);
        }
    };
    

    const handleLogout = () => {
        sessionStorage.removeItem("admin");
        setUserInfo(null);
        Swal.fire({
            icon: 'success',
            title: 'Logged out',
            text: 'You have been successfully logged out.',
            timer: 2000,
            showConfirmButton: false,
        }).then(() => {
            navigate("/admin");
        });
    };

    if (isCheckingAuth) return null; // or a spinner if you prefer

    return (
        <Routes>
            <Route path="/" element={<LoginRegister handleLogin={handleLogin} />} />
            {/* <Route
                path="*"
                element={
                    userInfo ? (
                        <Home userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            /> */}
            <Route
                path="*"
                element={
                    userInfo ? (
                        <ManageProduct userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="create-manage-product"
                element={
                    userInfo ? (
                        <CreateManageProduct userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="edit-manage-product"
                element={
                    userInfo ? (
                        <EditManageProduct userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="user-message"
                element={
                    userInfo ? (
                        <UserMessage userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="profile"
                element={
                    userInfo ? (
                        <Profile userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="manage-orders"
                element={
                    userInfo ? (
                        <ManageOrders userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
            <Route
                path="order-tracking"
                element={
                    userInfo ? (
                        <OrderTracking userInfo={userInfo} handleLogout={handleLogout} />
                    ) : (
                        <Navigate to="/admin" />
                    )
                }
            />
        </Routes>
    );
};
export default DashboardRoutes;
