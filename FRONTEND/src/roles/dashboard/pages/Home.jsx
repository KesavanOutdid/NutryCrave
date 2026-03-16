import React from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from '../components/Sidebar';
const Home = ({ userInfo, handleLogout }) => {

    return (
        // < !--Layout wrapper-- >
        <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                {/* <! --Menu --> */}
                <Sidebar/>
                {/* <!-- Layout container --> */}
                <div className="layout-page">
                    {/* <!-- Navbar --> */}
                    <Header userInfo={userInfo} handleLogout={handleLogout} />
                    {/* <!-- Content wrapper --> */}
                    <div className="content-wrapper">
                        {/* <!-- Content --> */}
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Home;