import { useState, useEffect } from "react";

const useCartTotalCount = (userInfo) => {
    const [cartTotalCounts, setCartTotalCount] = useState({});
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
            if (result.success) setCartTotalCount(result.data);
        } catch (error) {
            console.error("Error fetching cart total count:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartTotalCount();
    }, [userInfo]);

    return { cartTotalCounts, loading, refetchCart: fetchCartTotalCount };
};

export default useCartTotalCount;
