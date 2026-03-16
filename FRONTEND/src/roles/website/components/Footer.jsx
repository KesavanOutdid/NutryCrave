import React from "react";

const Footer = ({ }) => {
    const year = new Date();

    return (
        // < !--Footer Section Begin-- >
        <footer className="footer spad">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 col-md-6 col-sm-6">
                        <div className="footer__about">
                            <div className="footer__about__logo">
                                <a href="/"><img src="/assets/img/logo.png" alt="" style={{ maxWidth: '30%' }} /></a>
                            </div>
                            <ul>
                                <li>Address: No.57, 17th Cross, 7th Main road, BTM 2nd Stage, Bangalore-560076.</li>
                                <li>Phone: +91 80959 45298</li>
                                <li>Email: bhavani@outdidtech.com</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6 offset-lg-1">
                        <div className="footer__widget">
                            <h6>Useful Links</h6>
                            <ul>
                                <li><a href="#">About Us</a></li>
                                <li><a href="/contact">Contact</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Use</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="footer__widget">
                            <h6>Follow us on social media</h6>
                            <div className="footer__widget__social">
                                <a href="#"><i className="fa fa-facebook"></i></a>
                                <a href="#"><i className="fa fa-twitter"></i></a>
                                <a href="#"><i className="fa fa-instagram"></i></a>
                                <a href="#"><i className="fa fa-whatsapp"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-12">
                        <div className="footer__copyright">
                            <div className="footer__copyright__text">
                                <p>
                                    {/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
                                    Copyright &copy;<script>{year.getFullYear()}</script><a to="/" className="font-weight-bold" target="_blank"> Nutry Crave </a> All Rights Reserved.
                                    {/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
                                </p>
                            </div>
                            <div className="footer__copyright__payment">
                                <img src="/assets/img/payment-item1.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
        // {/* <!--Footer Section End-- > */ }
    );
};
export default Footer;