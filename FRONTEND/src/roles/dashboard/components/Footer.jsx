import React from "react";

const Footer = ({ }) => {
    const year = new Date();

    return (

        <footer className="content-footer footer bg-footer-theme">
            <div className="container-xxl d-flex flex-wrap justify-content-between py-2 flex-md-row flex-column">
                <div className="mb-2 mb-md-0">
                    ©{year.getFullYear()}, made with ❤️ by <a href="/admin" target="_blank" className="footer-link fw-bolder"> Nutry Crave</a>
                </div>
            </div>
        </footer>

    );
};
export default Footer;