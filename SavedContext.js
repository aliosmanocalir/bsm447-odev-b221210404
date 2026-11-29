import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@mars_saved_articles';

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const [savedArticles, setSavedArticles] = useState([]);

  // Uygulama ilk açıldığında kayıtlı haberleri telefondan oku
  useEffect(() => {
    const loadSavedArticles = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue !== null) {
          setSavedArticles(JSON.parse(jsonValue));
        }
      } catch (err) {
        console.error('Kayıtlı haberler okunamadı:', err);
      }
    };

    loadSavedArticles();
  }, []);

  // State değiştikçe AsyncStorage'a kaydet
  const persistArticles = async (nextList) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch (err) {
      console.error('Haberler kaydedilemedi:', err);
    }
  };

  const isSaved = (id) => savedArticles.some((item) => item.id === id);

  const toggleSave = (article) => {
    setSavedArticles((prev) => {
      const exists = prev.some((item) => item.id === article.id);
      const nextList = exists
        ? prev.filter((item) => item.id !== article.id)
        : [article, ...prev];

      persistArticles(nextList);
      return nextList;
    });
  };

  return (
    <SavedContext.Provider value={{ savedArticles, isSaved, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}