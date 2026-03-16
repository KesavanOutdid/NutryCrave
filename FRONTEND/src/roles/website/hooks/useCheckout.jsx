import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import axios from 'axios';
import { Country, State, City } from 'country-state-city';

const useCheckout = () => {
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        const phone = form.phone;
        if (phone.length < 10) {
            Swal.fire('Invalid Phone', 'Phone number must be exactly 10 digits.', 'error');
            return;
        }

        let zip = form.zip.replace(/\D/g, '').replace(/^0+/, '');
        if (zip.length < 6) {
            Swal.fire('Invalid ZIP', 'ZIP code must be exactly 6 digits after trimming leading zeros.', 'error');
            return;
        }

        const formData = { ...form, zip };

        for (let key in formData) {
            if (!formData[key] && key !== 'address2') {
                Swal.fire('Validation Error', 'Please fill all required fields.', 'error');
                return;
            }
        }

        try {
            const response = await axios.post('http://192.168.1.222:3232/nutryCraveWebsite/order', formData);
            if (response.data.status === 'Success') {
                Swal.fire('Order Placed', 'Your order has been successfully placed!', 'success');
            } else {
                Swal.fire('Error', 'Something went wrong. Please try again.', 'error');
            }
        } catch (err) {
            console.error(err);
            Swal.fire('Server Error', 'Failed to place order. Please try later.', 'error');
        }
    };

    return {
        form,
        handleChange,
        handleCountryChange,
        handleStateChange,
        handleCityChange,
        handleSubmit,
        countries,
        states,
        cities
    };
};

export default useCheckout;
