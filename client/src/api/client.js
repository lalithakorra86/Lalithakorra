import axios from 'axios';

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });

client.interceptors.request.use((config) => {
	const token = localStorage.getItem('portfolio_token');

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

client.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401 && localStorage.getItem('portfolio_token')) {
			localStorage.removeItem('portfolio_token');
		}

		return Promise.reject(error);
	},
);

export const getHealth = () => client.get('/health');
export const getCurrentUser = () => client.get('/auth/me');
export const loginRequest = (credentials) => client.post('/auth/login', credentials);
export const registerRequest = (details) => client.post('/auth/register', details);
export const getPortfolio = (username) => client.get(`/portfolio/${encodeURIComponent(username)}`);
export const createProject = (project) => client.post('/projects', project);
export const createSkill = (skill) => client.post('/skills', skill);
export const updateProfile = (profile) => client.put('/profile', profile);
export const sendContactMessage = (message) => client.post('/contact', message);

export default client;
