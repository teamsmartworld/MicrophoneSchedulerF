export const config = {
  API_BASE_URL: 'http://localhost:8080',
  API_VERSION: '/api/v1'
};

export const endpoints = {
  login: `${config.API_BASE_URL}${config.API_VERSION}/user/login`,
  register: `${config.API_BASE_URL}${config.API_VERSION}/user/register`
};