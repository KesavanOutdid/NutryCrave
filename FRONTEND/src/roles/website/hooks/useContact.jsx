import React, { useState } from "react";
import Swal from "sweetalert2";

const useContact = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "phone") {
            // Remove all non-digit characters
            let cleaned = value.replace(/\D/g, "");

            // Auto-trim leading digits 0–5
            while (cleaned.length > 0 && /^[0-5]/.test(cleaned.charAt(0))) {
                cleaned = cleaned.slice(1);
            }

            // Limit to max 10 digits
            if (cleaned.length > 10) cleaned = cleaned.slice(0, 10);

            setFormData((prev) => ({
                ...prev,
                phone: cleaned,
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };    

    const validate = () => {
        const { name, email, message } = formData;
        let phone = formData.phone;

        // Remove non-digit characters just in case
        phone = phone.replace(/\D/g, "");

        // Trim leading digits 0–5
        while (phone.length > 0 && /^[0-5]/.test(phone)) {
            phone = phone.slice(1);
        }

        // Update trimmed phone back to formData (optional)
        setFormData((prev) => ({ ...prev, phone }));

        // Now validate
        if (!name.trim()) return "Name is required";
        if (!/^[6-9]\d{9}$/.test(phone)) return "Phone must be 10 digits and start with 6-9";
        if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) return "Invalid email";
        if (!message.trim()) return "Message is required";

        return null;
    };    

    const handleSubmit = async (e) => {
        e.preventDefault();

        const error = validate();
        if (error) {
            Swal.fire("Validation Error", error, "warning");
            return;
        }

        setLoading(true);

        try {
            // Simulated server call (replace with real API endpoint)
            const res = await fetch("http://192.168.1.222:3131/nutryCraveWebsite/sendMessage", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const result = await res.json();

            if (result.success) {
                Swal.fire("Success", "Message sent successfully!", "success");
                setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
            } else {
                Swal.fire("Error", "Failed to send message.", "error");
            }
        } catch (err) {
            Swal.fire("Error", "Server error occurred.", "error");
        } finally {
            setLoading(false);
        }
    };

    return {
        formData, setFormData, loading, handleChange, handleSubmit, 
    };
};
export default useContact;