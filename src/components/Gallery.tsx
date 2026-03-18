export const Gallery = () => {
  const hairstyles = [
    {
      url: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=600&auto=format&fit=crop",
      alt: "Long Layers"
    },
    {
      url: "https://images.unsplash.com/photo-1595476108010-b4d1f8c2b1b1?q=80&w=600&auto=format&fit=crop",
      alt: "Classic Bob"
    },
    {
      url: "https://images.unsplash.com/photo-1582095133179-bf10b82f27f0?q=80&w=600&auto=format&fit=crop",
      alt: "Pixie Cut"
    },
    {
      url: "https://images.unsplash.com/photo-1592647425447-db84422f6e7a?q=80&w=600&auto=format&fit=crop",
      alt: "Curly Shag"
    },
    {
      url: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=600&auto=format&fit=crop",
      alt: "Men's Style"
    },
    {
      url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop",
      alt: "Texture Cut"
    }
  ];

  return (
    <section id="gallery" className="container">
      <h2 className="section-title">Trending Styles</h2>
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>Explore our latest professional hair transformations.</p>
      <div className="gallery-grid">
        {hairstyles.map((style, index) => (
          <div key={index} className="gallery-item">
            <img 
              src={style.url} 
              alt={style.alt}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const text = document.createElement('div');
                  text.textContent = `Haircut: ${style.alt}`;
                  text.style.color = '#888';
                  text.style.padding = '20px';
                  text.style.textAlign = 'center';
                  text.style.fontWeight = 'bold';
                  parent.appendChild(text);
                }
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
