import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ userInfo, children }) => {
    const [cartTotalCounts, setCartTotalCounts] = useState({});
    const [loading, setLoading] = useState(true);

    const fetchCartTotalCount = async () => {
        if (!userInfo?.data?.user_id || !userInfo?.data?.email) return;

        try {
            const response = await fetch('http://192.168.1.222:3232/nutryCraveWebsite/cartTotalCount', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: userInfo.data.user_id,
                    email: userInfo.data.email,
                }),
            });

            const result = await response.json();
            if (result.success) {
                setCartTotalCounts(result.data);
            }
        } catch (error) {
            console.error("Cart Count Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartTotalCount();
    }, [userInfo]);

    return (
        <CartContext.Provider value={{ cartTotalCounts, loading, refetchCart: fetchCartTotalCount }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);
