// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import '../styles/navbar.css';

// const Navbar = () => {
//   const location = useLocation();
//   const [isOpen, setIsOpen] = useState(false);

//   const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

//   return (
//     /* ─── ADDED THIS WRAPPER TO LOCK IT ON SCREEN ─── */
//     <div className="navbar-wrapper">
//       <nav className="navbar">
//         <div className="nav-container">
//           {/* Brand Logo Section */}
//           <Link to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
//             <span className="logo-icon">✦</span>
//             Teamflow
//           </Link>

//           {/* Hamburger Menu Icon for Mobile */}
//           <div className={`nav-hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
//             <span></span>
//             <span></span>
//             <span></span>
//           </div>

//           {/* Navigation Menu Wrapper */}
//           <div className={`nav-menu-wrapper ${isOpen ? 'active' : ''}`}>
//             <ul className="nav-menu">
//               <li className="nav-item">
//                 <Link to="/" className={isActive('/')} onClick={() => setIsOpen(false)}>
//                   Home
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link to="/about" className={isActive('/about')} onClick={() => setIsOpen(false)}>
//                   About Us
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link to="/services" className={isActive('/services')} onClick={() => setIsOpen(false)}>
//                   Services
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link to="/contact" className={isActive('/contact')} onClick={() => setIsOpen(false)}>
//                   Contact Us
//                 </Link>
//               </li>
//             </ul>

//             {/* Action Buttons (Right Side) */}
//             <div className="nav-actions">
//               <Link to="/login" className="btn-login" onClick={() => setIsOpen(false)}>Log In</Link>
//               <Link to="/signup" className="btn-signup" onClick={() => setIsOpen(false)}>Get Started</Link>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Navbar;





import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logoutUser } = useContext(AuthContext);

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  const handleLogoutClick = () => {
    logoutUser();
    setIsOpen(false);
    navigate("/");
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <div className="nav-container">
          {/* Brand Logo Section */}
          <Link to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
            <span className="logo-icon">✦</span>
            Teamflow
          </Link>

          {/* Hamburger Menu Icon for Mobile */}
          <div className={`nav-hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Navigation Menu Wrapper */}
          <div className={`nav-menu-wrapper ${isOpen ? 'active' : ''}`}>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className={isActive('/')} onClick={() => setIsOpen(false)}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className={isActive('/about')} onClick={() => setIsOpen(false)}>
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/services" className={isActive('/services')} onClick={() => setIsOpen(false)}>
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className={isActive('/contact')} onClick={() => setIsOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>

            {/* Dynamic Action Buttons Wrapper */}
            <div className="nav-actions">
              {currentUser ? (
                <>
                  <Link to="/dashboard" className="btn-signup" style={{ marginRight: '8px' }} onClick={() => setIsOpen(false)}>
                    Dashboard
                  </Link>
                  <button onClick={handleLogoutClick} className="btn-login" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-login" onClick={() => setIsOpen(false)}>Log In</Link>
                  <Link to="/register" className="btn-signup" onClick={() => setIsOpen(false)}>Get Started</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;