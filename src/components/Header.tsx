export const Header = () => {
  return (
    <header className="header">
      <div className="container nav">
        <a href="/" className="logo">
          KODAD<span> FAMOUS SALON</span>
        </a>
        <nav className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#gallery" className="nav-link">Gallery</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#book" className="btn btn-outline">Book Now</a>
        </nav>
      </div>
    </header>
  );
};
