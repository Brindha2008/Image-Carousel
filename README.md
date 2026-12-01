# Ex05 Image Carousel
## name: BRINDHA A R
## Date:1/12/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
## app.js
```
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
```

## OUTPUT
<img width="1917" height="982" alt="image" src="https://github.com/user-attachments/assets/8dc36692-f921-486d-94da-13c941baca32" />
<img width="1917" height="752" alt="image" src="https://github.com/user-attachments/assets/fdbaa982-070f-4a62-947d-76ff231c91ac" />
<img width="1917" height="855" alt="image" src="https://github.com/user-attachments/assets/192fda35-d409-4616-a825-7fc16b572c5e" />



## RESULT
The program for creating Image Carousel using React is executed successfully.
