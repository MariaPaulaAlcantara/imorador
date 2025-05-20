import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Button, Alert, TouchableOpacity } from "react-native";
import * as SecureStore from "expo-secure-store";  // Importando o expo-secure-store
import { useRouter } from "expo-router";  // Importando o hook de navegação
import { MaterialIcons } from '@expo/vector-icons';  // Importando o ícone de voltar

export default function AddPetScreen() {
  const [nome, setNome] = useState("");
  const [especie, setEspecie] = useState("");
  const [idade, setIdade] = useState("");
  const router = useRouter();  // Hook para navegação

  // Função para salvar os dados do pet na "sessão"
  const salvarPet = async () => {
    if (!nome || !especie || !idade) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    // Criando um objeto com os dados do pet
    const pet = {
      nome,
      especie: especie,
      idade: idade,
    };

    try {
      // Salvando o pet no SecureStore (ou seja, localmente no dispositivo)
      await SecureStore.setItemAsync("pet", JSON.stringify(pet));
      Alert.alert("Sucesso", "Pet salvo com sucesso!");

      // Limpar os campos após salvar
      setNome("");
      setEspecie("");
      setIdade("");

      // Voltar para a página anterior (Pets)
      router.back(); // Navega de volta para a tela anterior
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o pet.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Botão de Voltar no canto esquerdo */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}  // Navega para a tela anterior
      >
        <MaterialIcons name="arrow-back" size={30} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Adicionar Pet</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do Pet"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Espécie"
        value={especie}
        onChangeText={setEspecie}
      />
      <TextInput
        style={styles.input}
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
      />

      <Button title="Salvar Pet" onPress={salvarPet} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    padding: 24,
    position: "relative", // Necessário para o posicionamento do botão
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#ffffff",
    borderColor: "#1C5052",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    color: "#0A0C0D",
  },
  backButton: {
    position: "absolute", // Posição absoluta para colocar no canto superior esquerdo
    top: 40,
    left: 20,
    backgroundColor: "#348E91",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5, // Sombras para destacar o botão
  },
});
