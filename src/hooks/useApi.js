import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'http://localhost:8000/api';

const getUrl = (endpoint) => {
  if (endpoint.includes('?') || endpoint.endsWith('/')) return endpoint;
  return `${endpoint}/`;
};

const getAuthHeader = () => {
  const token = localStorage.getItem('access_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const useApi = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${API_BASE}${getUrl(endpoint)}`, {
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader()
        }
      });
      
      if (response.status === 401) {
        localStorage.clear();
        window.location.href = '/auth';
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result.results || result);
    } catch (err) {
      setError(err.message);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export const useMutation = (method = 'GET', commonHeaders = {}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mutate = async (endpoint, body = null, headers = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const isFormData = body instanceof FormData;
      
      const config = {
        method,
        headers: {
          ...commonHeaders,
          ...headers,
          ...getAuthHeader(),
        },
      };
      
      if (!isFormData && !config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'application/json';
      }

      if (isFormData && config.headers['Content-Type']) {
        delete config.headers['Content-Type'];
      }

      if (body && method !== 'GET') {
        config.body = isFormData ? body : JSON.stringify(body);
      }
      
      const response = await fetch(`${API_BASE}${getUrl(endpoint)}`, config);
      
      if (response.status === 401) {
        localStorage.clear();
        window.location.href = '/auth';
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const msg = errJson.detail || `HTTP error! status: ${response.status}`;
        throw new Error(msg);
      }
      
      if ((method === 'DELETE' && response.status === 204) || response.status === 204) {
        return { success: true };
      }
      
      const result = await response.json();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
};

export const useAuth = () => {
  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE}/token/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      if (!response.ok) throw new Error('Ошибка входа');
      
      const data = await response.json();
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      localStorage.setItem('user', JSON.stringify({ username }));
      
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await fetch(`${API_BASE}/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
         const err = await response.json();
         throw new Error(Object.values(err).flat().join(', ') || 'Ошибка');
      }
      
      const data = await response.json();
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  return { 
    user: JSON.parse(localStorage.getItem('user')), 
    login, 
    register, 
    logout: () => { localStorage.clear(); } 
  };
};
