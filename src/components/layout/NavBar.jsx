import React from 'react';
import { Navbar, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useTranslation } from '../../hooks/useTranslation.jsx';
import { useAuth } from '../../hooks/useAuth.js';

const NavBar = () => {
  const { theme, currentTheme, language, toggleTheme, toggleLanguage } = useTheme();
  const { t } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();

  const getLanguageFlag = () => {
    return language === 'en' ? '../src/assets/England.png' : '../src/assets/Sweden.png';
  };

  return (
    <Navbar
      expand="sm"
      bg={currentTheme}
      data-bs-theme={currentTheme}
      sticky="top"
      style={{ width: '101%', backgroundColor: '#0A1C2E', color: '#FFC012' }}
    >
      <Navbar.Brand as={Link} to="/home" style={{ marginLeft: '20px', color: '#FFC012' }}>
        <img
          src="../src/assets/Med-namn-transparent.png"
          alt="Logo"
          height="45px"
        />
      </Navbar.Brand>
      
      <Navbar.Brand as={Link} style={{ color: '#FFC012' }}>
        <img
          src={getLanguageFlag()}
          onClick={toggleLanguage}
          alt="Language toggle"
          width="40px"
          height="25px"
          style={{ marginBottom: '2px', marginLeft: '10px', cursor: 'pointer' }}
        />
      </Navbar.Brand>
      
      <Button variant="outline-secondary" size="sm" onClick={toggleTheme}>
        {currentTheme === 'dark' ? t('lightTheme') : t('darkTheme')}
      </Button>
      
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto" style={{ marginRight: '20px', color: '#FFC012' }}>
          <Navbar.Brand as={Link} to="/about" style={{ marginLeft: '20px', color: '#FFC012' }}>
            {t('about')}
          </Navbar.Brand>
          
          {!isAuthenticated() ? (
            <>
              <Nav.Link as={Link} to="/register" style={{ color: '#FFC012' }}>
                {t('register')}
              </Nav.Link>
              <Nav.Link as={Link} to="/login" style={{ color: '#FFC012' }}>
                {t('login')}
              </Nav.Link>
            </>
          ) : (
            <Button onClick={logout}>
              {user.name} {t('signOut')}
            </Button>
          )}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavBar;