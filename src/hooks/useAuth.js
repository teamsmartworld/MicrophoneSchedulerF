import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const [cookies, setCookie] = useCookies(['jwtToken', 'userName', 'userRole']);
  const navigate = useNavigate();

  const login = (jwtToken, userName, userRole) => {
    setCookie('jwtToken', jwtToken, { path: '/' });
    setCookie('userName', userName, { path: '/' });
    setCookie('userRole', userRole, { path: '/' });
  };

  const logout = () => {
    setCookie('jwtToken', '', { path: '/' });
    setCookie('userName', '', { path: '/' });
    setCookie('userRole', '', { path: '/' });
    navigate('/');
  };

  const isAuthenticated = () => {
    return cookies.userName && cookies.userName !== '';
  };

  const hasRole = (role) => {
    return cookies.userRole === role;
  };

  const isAdmin = () => hasRole('ROLE_ADMINISTRATOR');
  const isDirector = () => hasRole('ROLE_DIRECTOR');
  const isActor = () => hasRole('ROLE_ACTOR');

  return {
    user: {
      name: cookies.userName,
      role: cookies.userRole,
      token: cookies.jwtToken
    },
    login,
    logout,
    isAuthenticated,
    hasRole,
    isAdmin,
    isDirector,
    isActor
  };
};