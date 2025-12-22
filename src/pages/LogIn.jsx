import React, { useState } from 'react';
import { Button, Form, Container, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.jsx';
import { useTranslation } from '../hooks/useTranslation.jsx';
import { useAuth } from '../hooks/useAuth.js';

const LogIn = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/api/v1/user/login', {
        userName: event.currentTarget.elements.formUserName.value,
        password: event.currentTarget.elements.formPassword.value,
      });

      login(response.data.jwtToken, response.data.userName, response.data.userRole);
      navigate('/');
    } catch (error) {
      setError('Login failed. Please check your credentials.');
      console.error('Error logging in:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      backgroundImage: theme.background,
      width: '100vw',
      height: '100%',
      overflow: 'hidden',
      paddingBottom: '120px'
    }}>
      <Container style={{ 
        width: '50%', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <h1 style={{ marginTop: '20px' }}>{t('login')}</h1>
        <br />
        
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formUserName">
            <Form.Label>
              <b>{t('userName')}</b>
            </Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Enter username" 
              required 
            />
          </Form.Group>
          
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>
              <b>{t('password')}</b>
            </Form.Label>
            <Form.Control 
              type="password" 
              placeholder="Enter password" 
              required 
            />
          </Form.Group>
          
          <Button 
            variant="primary" 
            type="submit" 
            className="extButton"
            disabled={loading}
          >
            {loading ? 'Logging in...' : t('login')}
          </Button>
        </Form>
      </Container>
    </div>
  );
};

export default LogIn;