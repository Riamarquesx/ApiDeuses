import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { updateDeus } from "./Api";

export default function Alterar({ route, navigation }) {
  const { Deus } = route.params;
  const [nome, setNome] = useState(deus.nome);
  const [titulo, setTitulo] = useState(deus.titulo);
  const [religiao, setReligiao] = useState(deus.religiao);
  const [regiao, setRegiao] = useState(deus.regiao);
  const [descricao, setDescricao] = useState(deus.descricao);

  const handleUpdate = () => {
    const updatedData = {
      nome,
      titulo,
      religiao,
      regiao,
      descricao,
    };

    Alert.alert(
      'Confirmação',
      'Tem certeza de que deseja alterar este Deus?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Alterar',
          onPress: () => updateDeus(deus.id, updatedData, navigation),
        },
      ]
    );
  };

  return (
    <View>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput placeholder="Titulo" value={titulo} onChangeText={setTitulo} />
      <TextInput placeholder="Religião" value={religiao} onChangeText={setReligiao} />
      <TextInput placeholder="Região" value={regiao} onChangeText={setRegiao} />
      <TextInput placeholder="Descrição" value={descricao} onChangeText={setDescricao} />

      <Button title="Alterar" onPress={handleUpdate} />
    </View>
  );
}
