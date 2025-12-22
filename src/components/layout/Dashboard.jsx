import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useTranslation } from '../../hooks/useTranslation.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import ManageProductionHome from '../ManageProductionHome';
import Scene from '../Scene';
import Character from '../Character';
import CharacterScene from '../CharacterScene';
import MicrophoneProduction from '../MicrophoneProduction';
import Microphone from '../Microphone';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isAdmin, isDirector } = useAuth();

  useEffect(() => {
    const handleToggle = () => {
      if (window.innerWidth < 550 && open) {
        setOpen(false);
      }
    };
    window.addEventListener('resize', handleToggle);
    return () => window.removeEventListener('resize', handleToggle);
  }, [open]);

  const navigationItems = [
    {
      key: 'productions',
      label: t('theaterProductions'),
      path: '../dashboard',
      roles: ['admin', 'director']
    },
    {
      key: 'scenes',
      label: t('actScene'),
      path: '../dashboard/scene',
      roles: ['admin']
    },
    {
      key: 'characterScene',
      label: t('characterToScene'),
      path: '../dashboard/characterscene',
      roles: ['admin']
    },
    {
      key: 'character',
      label: t('character'),
      path: '../dashboard/character',
      roles: ['admin', 'director']
    },
    {
      key: 'microphoneProduction',
      label: t('microphoneInProduction'),
      path: '../dashboard/microphoneProduction',
      roles: ['admin', 'director']
    },
    {
      key: 'microphone',
      label: t('microphone'),
      path: '../dashboard/microphone',
      roles: ['admin']
    }
  ];

  const canAccessItem = (roles) => {
    return roles.includes('admin') && isAdmin() || 
           roles.includes('director') && isDirector();
  };

  return (
    <div style={{ display: 'flex', height: '100%', paddingBottom: '0px' }}>
      <button className="dashboard-toggle" onClick={() => setOpen(!open)}>
        <span className="material-symbols-outlined">
          {open ? 'toggle_on' : 'toggle_off'}
        </span>
      </button>
      
      <aside className={`aside ${open ? 'aside-open' : 'aside-closed'}`}>
        <Nav style={{ height: '100%', backgroundColor: '#0A1C2E', color: '#FFC012' }}>
          <ul style={{ listStyle: 'none', padding: 10 }}>
            {navigationItems.map(item => 
              canAccessItem(item.roles) && (
                <li key={item.key}>
                  <button
                    className="btn btn-outline-primary w-100 mb-2"
                    style={{ color: '#FFC012', borderColor: '#FFC012' }}
                    onClick={() => navigate(item.path)}
                  >
                    {item.label}
                  </button>
                </li>
              )
            )}
          </ul>
        </Nav>
      </aside>
      
      <div style={{
        background: theme.background,
        width: '100vw',
        overflow: 'hidden',
        marginLeft: '-2px'
      }}>
        <main style={{ flex: 2, padding: '16px', height: '100%' }}>
          <Routes>
            <Route path="/" element={<ManageProductionHome />} />
            <Route path="scene" element={<Scene />} />
            <Route path="character" element={<Character />} />
            <Route path="characterScene" element={<CharacterScene />} />
            <Route path="microphoneProduction" element={<MicrophoneProduction />} />
            <Route path="microphone" element={<Microphone />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;