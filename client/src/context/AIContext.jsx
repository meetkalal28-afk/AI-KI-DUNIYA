import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AIContext = createContext(null);

export const AIProvider = ({ children }) => {
  const [tools, setTools] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aikiduniya_favorites') || '[]');
    } catch {
      return [];
    }
  });

  const fetchTools = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const qs = new URLSearchParams(params).toString();
      const res = await fetch(`/api/ai${qs ? '?' + qs : ''}`);
      const data = await res.json();
      if (data.success) {
        setTools(data.data || []);
        return data.data || [];
      }
      setError(data.message || 'Failed to fetch tools');
      return [];
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch('/api/ai/categories');
      const data = await res.json();
      if (data.success) setCategories(data.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const getToolById = useCallback((id) => tools.find((t) => t.id === id), [tools]);
  const getToolBySlug = useCallback((slug) => tools.find((t) => t.slug === slug), [tools]);

  const toggleFavorite = (toolId) => {
    setFavorites((prev) => {
      const next = prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId];
      localStorage.setItem('aikiduniya_favorites', JSON.stringify(next));
      return next;
    });
  };

  const isFavorite = (toolId) => favorites.includes(toolId);

  useEffect(() => {
    fetchTools();
    fetchCategories();
  }, [fetchTools, fetchCategories]);

  return (
    <AIContext.Provider value={{
      tools, categories, loading, error, fetchTools, fetchCategories,
      getToolById, getToolBySlug, favorites, toggleFavorite, isFavorite,
    }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);