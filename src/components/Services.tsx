const womenServices = [
  {
    title: "Hair Cut & Styling",
    description: "Personalized cuts, blowouts, and styling for any occasion.",
    price: "from ₹800",
    icon: "✂️"
  },
  {
    title: "Global Hair Color",
    description: "Premium color application for a uniform and vibrant look.",
    price: "from ₹2,500",
    icon: "🎨"
  },
  {
    title: "Facial & Cleanup",
    description: "Deep cleansing and rejuvenation for glowing skin.",
    price: "from ₹1,200",
    icon: "✨"
  },
  {
    title: "Manicure & Pedicure",
    description: "Complete nail care and massage for hands and feet.",
    price: "from ₹1,000",
    icon: "💅"
  }
];

const menServices = [
  {
    title: "Hair Cut & Finish",
    description: "Precision cutting and styling by our expert barbers.",
    price: "from ₹400",
    icon: "🧔"
  },
  {
    title: "Beard Trim & Shape",
    description: "Professional grooming and shaping for a sharp look.",
    price: "from ₹250",
    icon: "🪒"
  },
  {
    title: "Hair Color / Dye",
    description: "Natural-looking gray coverage or trendy hair color.",
    price: "from ₹800",
    icon: "💇‍♂️"
  },
  {
    title: "Face Massage & Tan Removal",
    description: "Refreshing treatment for skin clarity and relaxation.",
    price: "from ₹600",
    icon: "💆‍♂️"
  }
];

export const Services = () => {
  return (
    <section id="services" className="container">
      <h2 className="section-title">Our Services</h2>
      
      <div style={{ marginBottom: '4rem' }}>
        <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem', color: '#d4af37' }}>Women's Boutique</h3>
        <div className="services-grid">
          {womenServices.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem', color: '#d4af37' }}>Men's Grooming</h3>
        <div className="services-grid">
          {menServices.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
