import React, { useRef, useEffect, useState } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Select from 'react-select';
import { useLocation, useNavigate } from 'react-router-dom';
import { Country, State, City } from 'country-state-city';
import Swal from "sweetalert2";

const Checkout = ({ userInfo, handleLogout }) => {
    const heroRef = useRef(null);
    const navigate = useNavigate();

    // const { form, handleChange, handleCountryChange, handleStateChange, handleCityChange, handleSubmit, countries, states, cities } = useCheckout();

    useEffect(() => {
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const location = useLocation();
    const { cartProducts, grandTotal } = location.state || {};
    const user_id = userInfo?.data?.user_id;
    console.log('Checkout Cart:', cartProducts);
    console.log('Grand Total:', grandTotal);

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

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        country: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        zip: ''
    });

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);

    useEffect(() => {
        setCountries(Country.getAllCountries());
    }, []);

    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === "phone") {
            value = value.replace(/\D/g, '');
            if (value.length > 10) value = value.slice(0, 10);
            if (/^[0-5]/.test(value)) value = value.replace(/^[0-5]+/, '');
        }

        if (name === "zip") {
            value = value.replace(/\D/g, '').replace(/^0+/, '');
            if (value.length > 6) value = value.slice(0, 6);
        }

        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleCountryChange = (country) => {
        setForm(prev => ({ ...prev, country: country.name, state: '', city: '' }));
        setStates(State.getStatesOfCountry(country.isoCode));
        setCities([]);
    };

    const handleStateChange = (state) => {
        setForm(prev => ({ ...prev, state: state.name, city: '' }));
        setCities(City.getCitiesOfState(state.countryCode, state.isoCode));
    };

    const handleCityChange = (city) => {
        setForm(prev => ({ ...prev, city: city.name }));
    };

    const RAZORPAY_KEY = "rzp_test_oHoZ3Q1fF6pYEI";

    const handleSubmit = async (e) => {
        e.preventDefault();

        const phone = form.phone.trim();
        if (phone.length !== 10) {
            return Swal.fire('Invalid Phone', 'Phone number must be exactly 10 digits.', 'error');
        }

        const zip = form.zip.replace(/\D/g, '').replace(/^0+/, '');
        if (zip.length !== 6) {
            return Swal.fire('Invalid ZIP', 'ZIP code must be exactly 6 digits.', 'error');
        }

        const formData = {
            ...form,
            orderProducts: cartProducts,
            grandTotal,
            user_id,
        };

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            console.log("Order API response:", data);

            if (data.status !== "success" || !data.data?.razorpayOrder?.id) {
                return Swal.fire("Error", data.message || "Order failed", "error");
            }

            const options = {
                key: RAZORPAY_KEY,
                amount: data.data.razorpayOrder.amount, // Amount in paise
                currency: "INR",
                order_id: data.data.razorpayOrder.id, 
                name: "NutryCrave",
                description: "Order Payment",
                handler: async (response) => {
                    console.log("Payment successful, verifying...", response);

                    try {
                        const verifyRes = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/orderVerify', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                ...response,
                                orderId: data.data.orderId, 
                                orderProducts: cartProducts,
                            }),
                        });

                        const verifyData = await verifyRes.json();
                        console.log("Verification response:", verifyData);

                        if (verifyData.status?.toLowerCase() === "success") {
                            Swal.fire({
                                icon: "success",
                                title: "Payment Successful",
                                text: "Your order has been placed!",
                                timer: 2000,
                                showConfirmButton: false,
                            }).then(() => {
                                setForm({});
                                navigate('/');
                            });
                        } else {
                            Swal.fire("Verification Failed", verifyData.message || "Payment could not be verified.", "error");
                        }
                    } catch (error) {
                        console.error("Verification error:", error);
                        Swal.fire("Error", "Something went wrong during verification.", "error");
                    }
                },
                modal: {
                    ondismiss: async () => {
                        console.warn("User dismissed payment modal.");
                        try {
                            await fetch("http://192.168.1.222:3232/nutryCraveWebsite/ordercancel", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    reason: "User cancelled payment",
                                    orderId: data.data.orderId,
                                }),
                            });
                            Swal.fire("Payment Cancelled", "You cancelled the payment", "warning");
                        } catch (cancelErr) {
                            console.error("Cancel Error:", cancelErr);
                        }
                    },
                },
                prefill: {
                    name: `${form.firstName} ${form.lastName}`,
                    email: form.email,
                    contact: phone,
                },
                theme: {
                    color: "#3399cc",
                },
            };

            const rzp = new window.Razorpay(options);

            rzp.on("payment.failed", function (response) {
                console.error("Payment failed:", response);
                Swal.fire("Payment Failed", response.error.description, "error");
            });

            rzp.open();

        } catch (err) {
            console.error("Order error:", err);
            Swal.fire("Server Error", "Failed to place order. Please try again later.", "error");
        }
    };
    
    return (
        <div ref={heroRef}>
            <Header userInfo={userInfo} handleLogout={handleLogout} />

            {/* <!-- Breadcrumb Section Begin --> */}
            <section className="breadcrumb-section set-bg" style={{ backgroundImage: "url('/assets/img/contact.jpg')" }}>
                <div className="container text-center">
                    <h2>Checkout</h2>
                    <div className="breadcrumb__option">
                        <a href="/">Home</a><span>Checkout</span>
                    </div>
                </div>
            </section>
            {/* <!-- Breadcrumb Section End --> */}

            {/* <!-- Checkout Section Begin --> */}
            <section className="checkout spad">
                <div className="container">
                    <div className="checkout__form">
                        <h4>Billing Details</h4>
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-lg-8 col-md-6">
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <div className="checkout__input">
                                                <p>First Name<span>*</span></p>
                                                <input type="text" name="firstName" style={{ color: 'black' }} value={form.firstName} onChange={handleChange} required />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="checkout__input">
                                                <p>Last Name<span>*</span></p>
                                                <input type="text" name="lastName" style={{ color: 'black' }} value={form.lastName} onChange={handleChange} required />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-lg-6">
                                            <div className="checkout__input">
                                                <p>Phone<span>*</span></p>
                                                <input type="text" name="phone" style={{ color: 'black' }} maxLength={10} minLength={10} value={form.phone} onChange={handleChange} required />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="checkout__input">
                                                <p>Email<span>*</span></p>
                                                <input type="email" name="email" style={{ color: 'black' }} value={form.email} onChange={(e) =>
                                                    handleChange({
                                                        target: {
                                                            name: 'email',
                                                            value: sanitizeEmail(e.target.value),
                                                        },
                                                    })
                                                } required />
                                            </div>
                                        </div>
                                    </div>


                                    <div className="checkout__input">
                                        <p>Address<span>*</span></p>
                                        <input type="text" name="address1" style={{ color: 'black' }} placeholder="Street Address" className="checkout__input__add" value={form.address1} onChange={handleChange} required />
                                        <input type="text" name="address2" style={{ color: 'black' }} placeholder="Apartment, suite, unit etc. (optional)" value={form.address2} onChange={handleChange} />
                                    </div>
                                    <div className="checkout__input">
                                        <p>Country<span>*</span></p>
                                        <Select options={countries} getOptionLabel={e => e.name} getOptionValue={e => e.isoCode} onChange={handleCountryChange} />
                                    </div>
                                    <div className="checkout__input">
                                        <p>State<span>*</span></p>
                                        <Select options={states} getOptionLabel={e => e.name} getOptionValue={e => e.isoCode} onChange={handleStateChange} />
                                    </div>
                                    <div className="checkout__input">
                                        <p>City<span>*</span></p>
                                        <Select options={cities} getOptionLabel={e => e.name} getOptionValue={e => e.name} onChange={handleCityChange} />
                                    </div>

                                    <div className="checkout__input">
                                        <p>Postcode / ZIP<span>*</span></p>
                                        <input type="text" name="zip" style={{ color: 'black' }} value={form.zip} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="col-lg-4 col-md-6">
                                    <div className="checkout__order devBorder">
                                        <h4>Your Order</h4>
                                        <h4 className="checkout__order__products"> <a href='/shop-grid' style={{ color: '#7fad39' }}>Go to Product Page </a><span ><a href='/shoping-cart' style={{ color: '#7fad39' }}>Back to Cart</a> </span></h4>
                                        <div className="checkout__order__total">Grand Total <span style={{ color: '#7fad39' }}>₹{grandTotal}</span></div>
                                        <button type="submit" className="site-btn devBorder">PLACE ORDER</button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
            {/* <!-- Checkout Section End --> */}
            <Footer />
        </div>
    );
};

export default Checkout;
