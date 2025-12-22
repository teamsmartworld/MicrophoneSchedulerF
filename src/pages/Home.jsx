import React from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';
import { useTheme } from '../hooks/useTheme.jsx';
import { useTranslation } from '../hooks/useTranslation.jsx';
import { useAuth } from '../hooks/useAuth.js';
import CookieConsent from '../components/CookieConsent';

const Home = () => {
  const [cookies] = useCookies(['cookieConsent']);
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isActor, isAdmin, isDirector } = useAuth();

  const navigationButtons = [
    {
      key: 'schedule',
      label: t('microphoneSchedule'),
      path: '/actorscenes',
      condition: isActor() || isAdmin() || isDirector()
    },
    {
      key: 'productions',
      label: t('theaterProductions'),
      path: '/dashboard',
      condition: isAdmin() || isDirector()
    },
    {
      key: 'users',
      label: t('userService'),
      path: '/userservice',
      condition: isAdmin()
    }
  ];

  return (
    <div style={{
      backgroundImage: theme.background,
      width: '100vw',
      height: '100%',
      overflow: 'hidden',
      paddingBottom: '120px'
    }}>
      {!cookies.cookieConsent && <CookieConsent />}
      
      <div style={{ textAlign: 'center', paddingTop: '20px' }}>
        <h1 style={{ fontFamily: 'Brush Script MT', fontSize: '44px' }}>
          Teaterstickorna
        </h1>
        <br />
        
        <img
          src="../src/assets/Stickan.png"
          alt="Theater logo"
          style={{ mixBlendMode: 'multiply' }}
        />
        <br />
        <br />
        
        {navigationButtons.map(button => 
          button.condition && (
            <div key={button.key} style={{ marginBottom: '20px' }}>
              <Button
                style={{ width: '240px' }}
                onClick={() => navigate(button.path)}
              >
                {button.label}
              </Button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Home;