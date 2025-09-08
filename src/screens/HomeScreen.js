// src/screens/HomeScreen.js

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';

import * as Animatable from 'react-native-animatable';
import LivroItem from '../components/LivroItem';
import { buscarLivrosAPI } from '../services/api';
import { colors } from '../styles/colors';

const HomeScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const [termoBusca, setTermoBusca] = useState('react native');
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    buscarLivros();
  }, []);

  const buscarLivros = async () => {
    if (!termoBusca.trim()) return;

    setCarregando(true);
    setErro(false);

    try {
      const resultados = await buscarLivrosAPI(termoBusca);
      setLivros(resultados);
    } catch (e) {
      setErro(true);
      setLivros([]);
    } finally {
      setCarregando(false);
    }
  };

  const backgroundColor = scheme === 'dark' ? colors.onyx : colors.white;
  const textColor = scheme === 'dark' ? colors.white : colors.onyx;
  const inputBorderColor = colors.blueMunsell;
  const buttonColor = colors.blueMunsell;

  return (
    <Animatable.View
      animation="fadeIn"
      duration={500}
      style={{ flex: 1, padding: 20, backgroundColor }}
    >
      <Animatable.Text
        animation="fadeInDown"
        delay={100}
        style={{
          fontSize: 28,
          fontWeight: 'bold',
          marginBottom: 20,
          textAlign: 'center',
          color: textColor,
        }}
      >
        Biblioteca 📚
      </Animatable.Text>

      <Animatable.View
        animation="fadeInUp"
        delay={200}
        style={{ flexDirection: 'row', marginBottom: 20 }}
      >
        <TextInput
          style={{
            flex: 1,
            backgroundColor: colors.white,
            borderRadius: 8,
            paddingHorizontal: 16,
            fontSize: 16,
            height: 50,
            marginRight: 10,
            borderWidth: 2,
            borderColor: inputBorderColor,
          }}
          placeholder="Buscar livros..."
          placeholderTextColor={scheme === 'dark' ? colors.white : colors.onyx}
          value={termoBusca}
          onChangeText={setTermoBusca}
          onSubmitEditing={buscarLivros}
          returnKeyType="search"
        />
        <TouchableOpacity
          onPress={buscarLivros}
          style={{
            backgroundColor: buttonColor,
            borderRadius: 8,
            paddingVertical: 14,
            paddingHorizontal: 30,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: colors.white, fontSize: 16, fontWeight: 'bold' }}>Buscar</Text>
        </TouchableOpacity>
      </Animatable.View>

      {erro && (
        <Text style={{ textAlign: 'center', marginBottom: 10, color: 'red' }}>
          Erro ao buscar livros. Tente novamente.
        </Text>
      )}

      {carregando ? (
        <ActivityIndicator size="large" color={buttonColor} />
      ) : (
        <FlatList
          data={livros}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animatable.View animation="fadeInUp" delay={index * 100}>
              <LivroItem livro={item} onPress={() => navigation.navigate('Detalhes', { livro: item })} />
            </Animatable.View>
          )}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 20, color: textColor }}>
              Nenhum livro encontrado.
            </Text>
          }
        />
      )}
    </Animatable.View>
  );
};

export default HomeScreen;
