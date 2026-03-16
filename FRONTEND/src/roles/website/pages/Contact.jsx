import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useContact from "../hooks/useContact";
const Contact = ({ userInfo, handleLogout }) => {
    const { formData, setFormData, loading, handleChange, handleSubmit,
    } = useContact();
    return (
        <div>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            {/* <!-- Breadcrumb Section Begin --> */}
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="breadcrumb__text">
                                <h2>Contact Us</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Contact Us</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Contact Section Begin --> */}
            <section className="contact spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                            <div className="contact__widget">
                                <span className="icon_phone"></span>
                                <h4>Phone</h4>
                                <p>+91 80959 45298</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                            <div className="contact__widget">
                                <span className="icon_pin_alt"></span>
                                <h4>Address</h4>
                                <p>No.57, 17th Cross, 7th Main road, BTM 2nd Stage, Bangalore-560076.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                            <div className="contact__widget">
                                <span className="icon_clock_alt"></span>
                                <h4>Open time</h4>
                                <p>9:00 am to 10:00 pm</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                            <div className="contact__widget">
                                <span className="icon_mail_alt"></span>
                                <h4>Email</h4>
                                <p>bhavani@outdidtech.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Contact Section End --> */}

            {/* <!-- Contact Form Begin --> */}
            <div className="contact-form spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="contact__form__title">
                                <h2>Get In Touch</h2>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-lg-4 col-md-4">
                                <input
                                    className="devBorder"
                                    type="text"
                                    name="name"
                                    placeholder="Your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-lg-4 col-md-4">
                                <input
                                    className="devBorder"
                                    type="text"
                                    name="phone"
                                    placeholder="Your Phone"
                                    maxLength={10}
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-lg-4 col-md-4">
                                <input
                                    className="devBorder"
                                    type="text"
                                    name="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-lg-12 col-md-12">
                                <input
                                    className="devBorder"
                                    type="text"
                                    name="subject"
                                    placeholder="Your Subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-lg-12 text-center">
                                <textarea
                                    className="devBorder"
                                    name="message"
                                    placeholder="Your message"
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                                <button type="submit" className="devBorder site-btn" disabled={loading}>
                                    {loading ? "Loading..." : "SEND MESSAGE"}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            {/* <!-- Contact Form End --> */}
            <Footer />
        </div >
    );
};
export default Contact;