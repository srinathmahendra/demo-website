import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const menuItems = [
    {
      name: "Qualifications ▾",
      id: "qualifications",
      options: ["Bachelor Degrees", "Masters Programs", "Certifications"],
    },
    {
      name: "Organizations ▾",
      id: "organizations",
      options: ["Partner Institutes", "Collaborations", "Corporate Programs"],
    },
    {
      name: "Research & Analysis ▾",
      id: "research",
      options: ["Publications", "Case Studies", "Data Insights"],
    },
    {
      name: "Lorem ipsum ▾",
      id: "lorem1",
      options: ["Option 1", "Option 2", "Option 3"],
    },
    {
      name: "Lorem ipsum ▾",
      id: "lorem2",
      options: ["Feature A", "Feature B", "Feature C"],
    },
  ];

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">LOGO</div>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation */}
      <nav className={`nav ${menuOpen ? "show" : ""}`}>
        {menuItems.map((item) => (
          <div key={item.id} className="nav-item">
            <div
              className="nav-item-header"
              onClick={() => (menuOpen ? toggleDropdown(item.id) : null)}
              onMouseEnter={() => !menuOpen && setActiveMenu(item.id)}
              onMouseLeave={() => !menuOpen && setActiveMenu(null)}
            >
              <span>{item.name}</span>
              {menuOpen && (
                <span className="toggle-icon">
                  {activeMenu === item.id ? "−" : "+"}
                </span>
              )}
            </div>

            {(activeMenu === item.id || (!menuOpen && activeMenu === item.id)) && (
              <div className={`dropdown ${menuOpen ? "mobile-dropdown" : ""}`}>
                {item.options.map((opt, i) => (
                  <a href="#" key={i}>
                    {opt}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

       
        
      </nav>

  
      <div className="header-right">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="search-icon"
          viewBox="0 0 24 24"
          fill="white"
          width="22px"
          height="22px"
        >
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14z" />
        </svg>
        <button className="enrolment-btn">Enrolment</button>
      </div>
    </header>
  );
};

export default Header;
