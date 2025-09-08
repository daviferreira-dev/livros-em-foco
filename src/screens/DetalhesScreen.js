// src/screens/DetalhesScreen.js

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const DetalhesScreen = ({ route }) => {
  const { livro } = route.params;
  const info = livro.volumeInfo;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {info.imageLinks?.thumbnail && (
        <Image source={{ uri: info.imageLinks.thumbnail }} style={styles.capa} />
      )}
      <Text style={styles.titulo}>{info.title}</Text>
      {info.authors && (
        <Text style={styles.autores}>{info.authors.join(', ')}</Text>
      )}
      {info.publishedDate && (
        <Text style={styles.data}>Publicado em: {info.publishedDate}</Text>
      )}
      {info.description ? (
        <Text style={styles.descricao}>{info.description}</Text>
      ) : (
        <Text style={styles.descricao}>Sem descrição disponível.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
  },
  capa: {
    width: 120,
    height: 180,
    marginBottom: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  autores: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 4,
    textAlign: 'center',
  },
  data: {
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'justify',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    justifyContent: 'center',
  }
});

export default DetalhesScreen;
