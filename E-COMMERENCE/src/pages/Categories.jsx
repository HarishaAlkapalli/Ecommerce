
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../services/api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/categories")
      .then((response) => {
        setCategories(
          response.data.filter(
            (category) => category.categoryName
          )
        );
      })
      .catch((err) => {
        console.error("Error loading categories:", err);
        setError("Unable to load categories. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const getCategoryImage = (category) => {
    if (category.imageUrl) {
      return category.imageUrl;
    }

    const name = (category.categoryName || "").toLowerCase();

    if (name.includes("electronic")) {
      return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700";
    }

    if (name.includes("cloth") || name.includes("fashion")) {
      return "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700";
    }

    if (name.includes("home")) {
      return "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700";
    }

    if (name.includes("cosmetic") || name.includes("beauty")) {
      return "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700";
    }

    return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700";
  };

  if (loading) {
    return (
      <div className="sh-page-message">
        <p>Loading categories...</p>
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
    <main className="sh-categories-page">

      <section className="sh-page-heading">
        <span className="sh-eyebrow">FIND WHAT YOU LOVE</span>
        <h1>Explore Categories</h1>
        <p>
          Browse our collections and discover products
          for every part of your life.
        </p>
      </section>

      <section className="sh-categories-content">

        <div className="sh-categories-grid">

          {categories.map((category) => (
            <article className="sh-store-category-card" key={category.id}>

              <div className="sh-store-category-image">
                <img
                  src={getCategoryImage(category)}
                  alt={category.categoryName}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700";
                  }}
                />
              </div>

              <div className="sh-store-category-info">

                <span className="sh-category-small-label">
                  SHOP THE COLLECTION
                </span>

                <h2>{category.categoryName}</h2>

                <p>
                  {category.description ||
                    `Explore our ${category.categoryName} collection.`}
                </p>

                <button
                  onClick={() =>
                    navigate(`/products?categoryId=${category.id}`)
                  }
                >
                  Explore Products
                  <ArrowRight size={17} />
                </button>

              </div>

            </article>
          ))}

        </div>

        {categories.length === 0 && (
          <div className="sh-no-products">
            <p>No categories are available right now.</p>
          </div>
        )}

      </section>
    </main>
  );
}

export default Categories;
