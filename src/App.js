import React, { useState } from 'react';

const images = [
  'https://picsum.photos/300?random=1',
  'https://picsum.photos/300?random=2',
  'https://picsum.photos/300?random=3',
];

function App() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Image Carousel 📸</h2>
      <img
        src={images[index]}
        alt="carousel"
        style={{ width: '300px', borderRadius: '10px' }}
      />
      <div style={{ marginTop: '15px' }}>
        <button onClick={prev} style={{ marginRight: '10px' }}>
          Previous
        </button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}

export default App;
