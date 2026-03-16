import React, { useState, useEffect } from "react";
import axios from 'axios';
import Swal from 'sweetalert2';

const useHome = () => {
    const [products, setProducts] = useState([]);
    const [shuffledProducts, setShuffledProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [hoverIndex, setHoverIndex] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);

    const toggleDropdown = () => setShowDropdown(prev => !prev);

    const productsPerPage = 12;

    // Fetch products once
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.post('http://192.168.1.222:3232/nutryCraveWebsite/fetchAllProducts');
                if (response.data.success) {
                    setProducts(response.data.allProducts);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Shuffle and apply category filtering
    useEffect(() => {
        const shuffleArray = (array) => {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        };

        if (products.length) {
            const shuffled = shuffleArray(products);
            setShuffledProducts(shuffled);

            if (selectedCategory) {
                setFilteredProducts(shuffled.filter(p => p.name === selectedCategory));
            } else {
                setFilteredProducts(shuffled);
            }
        }
    }, [products, selectedCategory]);

    // Handle search logic
    const handleSearch = (e) => {
        e.preventDefault();
        const trimmedTerm = searchTerm.trim().toLowerCase();

        if (!trimmedTerm) return;

        const results = products.filter(product =>
            product.name.toLowerCase().includes(trimmedTerm)
        );

        if (results.length > 0) {
            setFilteredProducts(results);
            setSelectedCategory(null); // Reset any existing category filter
            setCurrentPage(1);

            const target = document.getElementById("productShow");
            if (target) target.scrollIntoView({ behavior: "smooth" });
        } else {
            Swal.fire({
                icon: 'warning',
                title: 'No products found',
                text: `No product matches "${searchTerm}"`,
            });
        }
    };

    // Current paginated products
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const startIndex = (currentPage - 1) * productsPerPage;
    const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

    const uniqueNames = [...new Set(products.map(product => product.name))];

    return {
        products,
        loading,
        selectedCategory,
        setSelectedCategory,
        shuffledProducts,
        setShuffledProducts,
        filteredProducts,
        setFilteredProducts,
        currentProducts,
        currentPage,
        setCurrentPage,
        totalPages,
        searchTerm,
        setSearchTerm,
        handleSearch,
        hoverIndex,
        setHoverIndex,
        showDropdown,
        setShowDropdown,
        toggleDropdown,
        uniqueNames
    };
};

export default useHome;
