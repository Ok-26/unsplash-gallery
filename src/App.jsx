import { useEffect, useState } from "react";
import "./App.css";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const categories = [
  "Nature",
  "Technology",
  "Travel",
  "Architecture",
  "Animals",
  "Food",
  "People",
];

function App() {
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("Nature");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchImages = async (query = "Nature") => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          query
        )}&per_page=30&client_id=${ACCESS_KEY}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch images");
      }

      const data = await response.json();

      setImages(data.results);
    } catch (err) {
      console.error(err);
      setError("Images load nahi ho rahi. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages("Nature");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (!query) return;

    fetchImages(query);
  };

  const handleCategory = (category) => {
    setSearch(category);
    fetchImages(category);
  };

  const downloadImage = async (imageUrl, imageId) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `unsplash-image-${imageId}.jpg`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);

      // Fallback
      window.open(imageUrl, "_blank");
    }
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-container">

          <div className="logo">
            <div className="logo-icon">I</div>

            <span>
              Image<span>Gallery</span>
            </span>
          </div>

          <div className="nav-right">
            <span>Powered by Unsplash</span>

            <div className="status-dot">
              <span></span>
              API Online
            </div>
          </div>

        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-badge">
            <span>✦</span>
            Explore the visual world
          </div>

          <h1>
            Discover images that
            <br />
            <span>inspire you.</span>
          </h1>

          <p>
            Search millions of high-quality photos from Unsplash
            and find the perfect image for your next project.
          </p>

          {/* SEARCH */}

          <form
            className="search-box"
            onSubmit={handleSearch}
          >

            <div className="search-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </div>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search photos..."
            />

            <button type="submit">
              Search
            </button>

          </form>

        </div>

      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="categories-section">

        <div className="categories">

          {categories.map((category) => (
            <button
              key={category}
              className={
                search.toLowerCase() ===
                category.toLowerCase()
                  ? "category active"
                  : "category"
              }
              onClick={() =>
                handleCategory(category)
              }
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* ================= GALLERY ================= */}

      <main className="gallery-container">

        <div className="gallery-header">

          <div>
            <span className="section-label">
              Collection
            </span>

            <h2>
              {search || "Discover"}
            </h2>
          </div>

          <span className="result-count">
            {images.length} photos
          </span>

        </div>

        {/* ERROR */}

        {error && (
          <div className="error-box">

            <h3>
              Something went wrong
            </h3>

            <p>
              {error}
            </p>

            <button
              onClick={() =>
                fetchImages(search)
              }
            >
              Try Again
            </button>

          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="loading-grid">

            {Array.from({
              length: 8,
            }).map((_, index) => (
              <div
                className="skeleton"
                key={index}
              />
            ))}

          </div>
        )}

        {/* IMAGES */}

        {!loading &&
          !error &&
          images.length > 0 && (
            <div className="image-grid">

              {images.map((image) => (
                <div
                  className="image-card"
                  key={image.id}
                >

                  <img
                    src={image.urls.regular}
                    alt={
                      image.alt_description ||
                      "Unsplash photo"
                    }
                    loading="lazy"
                  />

                  <div className="card-gradient"></div>

                  {/* DOWNLOAD */}

                  <div className="image-actions">

                    <button
                      className="action-button"
                      title="Download image"
                      onClick={() =>
                        downloadImage(
                          image.urls.full,
                          image.id
                        )
                      }
                    >

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 3v12" />
                        <path d="m7 10 5 5 5-5" />
                        <path d="M5 21h14" />
                      </svg>

                    </button>

                  </div>

                  {/* IMAGE DETAILS */}

                  <div className="image-details">

                    <div className="photographer">

                      <div className="avatar">
                        {image.user.name
                          ?.charAt(0)
                          .toUpperCase() || "U"}
                      </div>

                      <div>
                        <span>
                          PHOTOGRAPHER
                        </span>

                        <strong>
                          {image.user.name}
                        </strong>
                      </div>

                    </div>

                    <div className="likes">
                      ♥ {image.likes}
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        {/* NO RESULTS */}

        {!loading &&
          !error &&
          images.length === 0 && (
            <div className="empty-box">

              <h3>
                No images found
              </h3>

              <p>
                Try searching for something else.
              </p>

            </div>
          )}

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">

            <div className="logo">
              <div className="logo-icon">
                I
              </div>

              <span>
                Image<span>Gallery</span>
              </span>
            </div>

            <p>
              Discover beautiful images powered
              by the Unsplash API.
            </p>

          </div>

          <div className="footer-right">
            Powered by{" "}
            <strong>Unsplash API</strong>
          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © 2026 ImageGallery
          </span>

          <span>
            Built with React
          </span>

        </div>

      </footer>

    </div>
  );
}

export default App;