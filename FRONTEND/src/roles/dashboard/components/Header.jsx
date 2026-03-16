import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ userInfo, handleLogout, toggleSidebar }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? "active" : "";

    return (
        <div>
            <nav
                className="layout-navbar container-xxl navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
                id="layout-navbar" style={{ borderRadius: '10px' }}
            >
                <div className="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
                    <a
                        className="nav-item nav-link px-0 me-xl-4"
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            toggleSidebar(); // Trigger sidebar toggle
                        }}
                    >
                        <i className="bx bx-menu bx-sm"></i>
                    </a>
                </div>

                <div className="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
                    <div>Welcome: {userInfo.email}</div>
                    <ul className="navbar-nav flex-row align-items-center ms-auto">
                        <li className="nav-item navbar-dropdown dropdown-user dropdown">
                            <a className="nav-link dropdown-toggle hide-arrow" href="#" data-bs-toggle="dropdown">
                                <div className="avatar avatar-online">
                                    <img src="/dashboard/assets/img/avatars/1.png" alt="avatar" className="w-px-40 h-auto rounded-circle" />
                                </div>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end">
                                <li>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0 me-3">
                                                <div className="avatar avatar-online">
                                                    <img src="/dashboard/assets/img/avatars/1.png" alt="avatar" className="w-px-40 h-auto rounded-circle" />
                                                </div>
                                            </div>
                                            <div className="flex-grow-1">
                                                <small className="text-muted">Admin: {userInfo.email}</small>
                                            </div>
                                        </div>
                                    </a>
                                </li>
                                <li><div className="dropdown-divider"></div></li>
                                <li>
                                    <Link to="/admin/profile" className="dropdown-item">
                                        <i className="bx bx-user me-2"></i>
                                        <span className="align-middle">My Profile</span>
                                    </Link>
                                </li>
                                <li><div className="dropdown-divider"></div></li>
                                <li>
                                    <p className="dropdown-item" onClick={handleLogout}>
                                        <i className="bx bx-power-off me-2"></i>
                                        <span className="align-middle">Log Out</span>
                                    </p>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    );
};

export default Header;
