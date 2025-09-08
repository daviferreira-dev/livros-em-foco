// src/services/api.js

export const buscarLivrosAPI = async (termoBusca) => {
    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(termoBusca)}&maxResults=20`;
  
    try {
      const response = await fetch(url);
      const json = await response.json();
      return json.items || [];
    } catch (error) {
      throw new Error('Erro ao buscar livros');
    }
  };
  