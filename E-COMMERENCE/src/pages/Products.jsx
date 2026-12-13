
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import api from "../services/api";

const fallbackImage =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const selectedCategory = searchParams.get("categoryId") || "All";

    useEffect(() => {
        const loadData = async () => {
            try {
                const [productResponse, categoryResponse] = await Promise.all([
                    api.get("/products"),
                    api.get("/categories")
                ]);

                setProducts(productResponse.data);

                setCategories(
                    categoryResponse.data.filter(
                        (category) => category.categoryName
                    )
                );
            } catch (err) {
                console.error("Error loading data:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            selectedCategory === "All" ||
            String(product.categoryId) === selectedCategory;

        const matchesSearch =
            (product.productName || "")
                .toLowerCase()
                .includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const handleAddToCart = (product) => {
        if (!isLoggedIn) {
            alert("Please login to add products to your cart.");
            navigate("/login");
            return;
        }

        if (product.quantity <= 0) {
            alert("This product is out of stock.");
            return;
        }

        addToCart({
            id: product.id,
            name: product.productName,
            category: product.categoryName,
            price: product.price,
            image: product.imageUrl || fallbackImage,
            stockQuantity: product.quantity,
            quantity: 1
        });

        alert(`${product.productName} added to cart!`);
    };

    if (loading) {
        return (
            <div className="sh-page-message">
                <p>Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="sh-page-message sh-error">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <main className="sh-products-page">

            <section className="sh-page-heading">
                <span className="sh-eyebrow">DISCOVER OUR COLLECTION</span>
                <h1>Our Products</h1>
                <p>Explore our latest products and find your favourites.</p>
            </section>

            <section className="sh-products-content">

                <div className="sh-product-search">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="sh-filter-buttons">

                    <button
                        className={selectedCategory === "All" ? "active" : ""}
                        onClick={() => navigate("/products")}
                    >
                        All
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={
                                selectedCategory === String(category.id)
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                navigate(`/products?categoryId=${category.id}`)
                            }
                        >
                            {category.categoryName}
                        </button>
                    ))}

                </div>

                <div className="sh-products-grid">

                    {filteredProducts.map((product) => (
                        <article className="sh-store-product-card" key={product.id}>

                            <div className="sh-store-product-image">
                                <img
                                    src={product.imageUrl || fallbackImage}
                                    alt={product.productName}
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = fallbackImage;
                                    }}
                                />

                                <span className="sh-store-category-label">
                                    {product.categoryName || "HariDiv"}
                                </span>
                            </div>

                            <div className="sh-store-product-info">

                                <p className="sh-store-brand">
                                    {product.brand || product.categoryName}
                                </p>

                                <h3>{product.productName}</h3>

                                <h4>
                                    ₹{Number(product.price).toLocaleString("en-IN")}
                                </h4>

                                <p className="sh-stock-text">
                                    {product.quantity > 0
                                        ? `Available: ${product.quantity}`
                                        : "Out of stock"}
                                </p>

                                <div className="sh-product-actions">

                                    <button
                                        className="sh-add-cart-btn"
                                        disabled={product.quantity <= 0}
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        <ShoppingCart size={17} />
                                        {product.quantity <= 0
                                            ? "Out of Stock"
                                            : "Add To Cart"}
                                    </button>

                                    <button
                                        className="sh-view-details-btn"
                                        onClick={() =>
                                            navigate(`/product/${product.id}`)
                                        }
                                    >
                                        View Details
                                    </button>

                                </div>

                            </div>
                        </article>
                    ))}

                </div>

                {filteredProducts.length === 0 && (
                    <div className="sh-no-products">
                        <h3>No products found</h3>
                        <p>Try another search or select a different category.</p>

                        <button onClick={() => {
                            setSearch("");
                            navigate("/products");
                        }}>
                            Show All Products
                        </button>
                    </div>
                )}

            </section>
        </main>
    );
}

export default Products;
