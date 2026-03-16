import React, { useRef, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";

const Blog = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);

    useEffect(() => {
        // Scroll to the hero section when the page loads
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            {/* <!-- Breadcrumb Section Begin --> */}
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="breadcrumb__text">
                                <h2>Blog</h2>
                                <div className="breadcrumb__option">
                                    <a href="/">Home</a>
                                    <span>Blog</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Blog Section Begin --> */}
            <section className="from-blog spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/peanut-bar.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 4,2025</li>
                                    </ul>
                                    <h5><a href="#">Peanut Bar</a></h5>
                                    <p>Peanut balls are so yummy and tasty, with that perfect crunchy and sweet mix that feels healthy too. They make a great snack when you want something satisfying and natural!</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/Sesame-bar.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 5,2025</li>
                                    </ul>
                                    <h5><a href="#">Sesame Bar</a></h5>
                                    <p>Sesame bars are so tasty and crunchy, a really healthy snack that satisfies my sweet tooth. I love how natural and flavorful they are—perfect for anytime energy!</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img src="/assets/img/blog/puffed-rice-balls.jpg" alt="" />
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 6,2025</li>
                                    </ul>
                                    <h5><a href="#">Puffed Rice Balls</a></h5>
                                    <p>Puffed rice balls are super yummy and light, making a tasty and healthy snack anytime. I love their crunchy texture and how they’re perfect for a quick energy boost!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- Blog Section End --> */}
            <Footer />
        </div>
    );
};
export default Blog;