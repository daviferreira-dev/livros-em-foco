// src/components/LivroItem.js

import React from 'react';
import { View, Text, Image, TouchableOpacity, useColorScheme } from 'react-native';
import { colors } from '../styles/colors';

const LivroItem = ({ livro, onPress }) => {
  const scheme = useColorScheme(); // Detecta o tema
  const info = livro.volumeInfo;

  // Cores baseadas no tema
  const cardBackground = scheme === 'dark' ? colors.onyx : colors.white;
  const titleColor = scheme === 'dark' ? colors.white : colors.onyx;
  const authorsColor = scheme === 'dark' ? colors.blueMunsell : colors.paynesGray;

  return React.createElement(
    TouchableOpacity,
    { style: [{
        flexDirection: 'row',
        borderRadius: 12,
        padding: 16,
        marginVertical: 12,
        shadowColor: colors.blueMunsell,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
        alignItems: 'center',
        backgroundColor: cardBackground,
      }], onPress: onPress },
    info.imageLinks?.thumbnail
      ? React.createElement(Image, { source: { uri: info.imageLinks.thumbnail }, style: { width: 70, height: 100, borderRadius: 8, marginRight: 15 } })
      : React.createElement(View, { style: { width: 70, height: 100, borderRadius: 8, marginRight: 15, backgroundColor: '#eaeaea' } }),
    React.createElement(
      View,
      { style: { flex: 1 } },
      React.createElement(
        Text,
        { style: [{ fontSize: 18, fontWeight: 'bold', color: titleColor }] },
        info.title
      ),
      info.authors && React.createElement(
        Text,
        { style: [{ fontSize: 14, color: authorsColor }] },
        info.authors.join(', ')
      )
    )
  );
};

export default LivroItem;
