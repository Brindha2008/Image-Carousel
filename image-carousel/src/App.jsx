import React, { useState, useEffect } from "react";

export default function App() {
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
      title: "Nebula in Deep Space"
    },
    {
      url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      title: "Planet Earth from Orbit"
    },
    {
      url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80",
      title: "Astronaut Spacewalk"
    },
    {
      url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800&q=80",
      title: "Milky Way Galaxy"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextImage();
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "30px", fontFamily: "sans-serif" }}>
      <h2>Space Exploration Image Carousel</h2>

      <div>
        <img
          src={slides[currentIndex].url}
          alt={slides[currentIndex].title}
          style={{ width: "80%", maxWidth: "600px", height: "350px", objectFit: "cover", borderRadius: "12px" }}
        />
        <p style={{ fontSize: "18px", fontWeight: "bold", marginTop: "10px" }}>
          {slides[currentIndex].title} ({currentIndex + 1} / {slides.length})
        </p>
      </div>

      <div style={{ marginTop: "15px" }}>
        <button onClick={prevImage} style={{ padding: "10px 20px", marginRight: "10px", cursor: "pointer" }}>
          Previous
        </button>
        <button onClick={nextImage} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Next
        </button>
      </div>
    </div>
  );
}