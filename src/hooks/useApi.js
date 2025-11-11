import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'http://localhost:3001';

export const useApi = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE}${endpoint}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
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
        },
      };
      
      if (!isFormData && !config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'application/json';
      }

      if (body && method !== 'GET') {
        config.body = isFormData ? body : JSON.stringify(body);
      }
      
      const response = await fetch(`${API_BASE}${endpoint}`, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      if (method === 'DELETE' && response.status === 200) {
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
