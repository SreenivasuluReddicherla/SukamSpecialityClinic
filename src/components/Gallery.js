import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./Gallery.css";
const allImages = [
  { id: 0, category: "Hospital", src: require("../assets/G0.JPG"), thumbnail: require("../assets/responsive/gallery-0.webp") },
  { id: 1, category: "Reception", src: require("../assets/G1.JPG"), thumbnail: require("../assets/responsive/gallery-1.webp") },
  { id: 2, category: "Reception", src: require("../assets/G2.JPG"), thumbnail: require("../assets/responsive/gallery-2.webp") },
  { id: 3, category: "Hospital", src: require("../assets/G3.JPG"), thumbnail: require("../assets/responsive/gallery-3.webp") },
  { id: 4, category: "Labs", src: require("../assets/G4.JPG"), thumbnail: require("../assets/responsive/gallery-4.webp") },
  { id: 5, category: "Labs", src: require("../assets/G5.JPG"), thumbnail: require("../assets/responsive/gallery-5.webp") },
  { id: 6, category: "Labs", src: require("../assets/G6.JPG"), thumbnail: require("../assets/responsive/gallery-6.webp") },
  { id: 7, category: "Labs", src: require("../assets/G7.JPG"), thumbnail: require("../assets/responsive/gallery-7.webp") },
  { id: 8, category: "Labs", src: require("../assets/G8.JPG"), thumbnail: require("../assets/responsive/gallery-8.webp") },
  { id: 9, category: "Wards", src: require("../assets/G9.JPG"), thumbnail: require("../assets/responsive/gallery-9.webp") },
  { id: 10, category: "Wards", src: require("../assets/G10.JPG"), thumbnail: require("../assets/responsive/gallery-10.webp") },
  { id: 11, category: "Hospital", src: require("../assets/G11.JPG"), thumbnail: require("../assets/responsive/gallery-11.webp") },
  { id: 12, category: "Hospital", src: require("../assets/G12.JPG"), thumbnail: require("../assets/responsive/gallery-12.webp") },
  { id: 13, category: "Reception", src: require("../assets/G13.JPG"), thumbnail: require("../assets/responsive/gallery-13.webp") },
];

const categories = ["All", "Hospital", "Wards", "Labs", "Reception"];

const Gallery = ({ preview = false }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(null);
  const featured = preview && selectedCategory === "All";
  const filteredImages =
    selectedCategory === "All"
      ? (featured ? [2, 0, 5, 9, 3].map(id => allImages[id]) : allImages)
      : allImages.filter((img) => img.category === selectedCategory);

  const selectedImage = filteredImages[currentIndex];

  const move = (direction) => {
    const index = (currentIndex + direction + filteredImages.length) % filteredImages.length;
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!selectedImage) return;
    const close = (event) => {
      if (event.key === "Escape") setCurrentIndex(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selectedImage]);

  return (
    <div className="gallery-container">
      <h2 className="gallery-title">Sukam Gallery</h2>

      {/* Category Filters */}
      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category}
            aria-pressed={selectedCategory === category}
            className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => { setCurrentIndex(null); setSelectedCategory(category); }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className={featured ? "gallery-grid gallery-preview" : "gallery-grid"}>
        {filteredImages.length > 0 ? (
          filteredImages.map((image, index) => (
            <button
              key={image.id}
              className="gallery-item"
              onClick={() => setCurrentIndex(index)}
            >
              <img src={image.thumbnail} alt={image.category + " photo " + (index + 1)}
                loading="lazy" className="gallery-image" />
            </button>
          ))
        ) : (
          <p className="no-images">No images available in this category.</p>
        )}
      </div>

      {preview && <Link to="/gallery" className="clinic-link gallery-all">View all photos <FiArrowRight /></Link>}

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setCurrentIndex(null)}>
          <button aria-label="Previous photo" className="prev-btn" onClick={(e) => { e.stopPropagation(); move(-1); }}>❮</button>
          <img
            src={selectedImage.src}
            alt={selectedImage.category + " photo " + (currentIndex + 1)}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
          <button aria-label="Next photo" className="next-btn" onClick={(e) => { e.stopPropagation(); move(1); }}>❯</button>
          <button aria-label="Close gallery" className="close-lightbox" onClick={() => setCurrentIndex(null)}>✖</button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
