import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { createDeus } from "./Api";

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [titulo, setTitulo] = useState('');
  const [religiao, setReligiao] = useState('');
  const [regiao, setRegiao] = useState('');
  const [descricao, setDescricao] = useState('');

  const handleSubmit = async () => {
    if (!nome || !titulo || !religiao || !regiao || !descricao ) {
      Alert.alert("Atenção', 'Preencha tododos os campos antes de cadastrar.");
      return;
    }

    const newDeus = { nome, titulo, religiao, regiao, descricao };


      const addedDeus = await createDeus(newDeus);
      if (addedDeus) {
        Alert.alert("Sucesso!", "Cadastro realizado com sucesso!", [
          { text: 'OK', onPress: () => navigation.navigate('Home') },
        ]);
      }
      
    setNome('');
    setTitulo('');
    setReligiao('');
    setRegiao('');
    setDescricao('');
  };

  return (
    <View>
      <TextInput placeholder="Nome:" value={nome} onChangeText={setNome} />
      <TextInput placeholder="Titulo:" value={titulo} onChangeText={setTitulo} />
      <TextInput placeholder="Religião:" value={religiao} onChangeText={setReligiao} />
      <TextInput placeholder="Região:" value={regiao} onChangeText={setRegiao} />
      <TextInput placeholder="Descricâo:" value={descricao} onChangeText={setDescricao} />

      <Button title="Cadastrar" onPress={handleSubmit} />
    </View>
  );
}
