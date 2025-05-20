import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import * as SecureStore from "expo-secure-store";  // Importando o expo-secure-store
import { useRouter } from "expo-router";  // Importando o hook de navegação para o botão de "+" (adicionar pet)
import { MaterialIcons } from '@expo/vector-icons';  // Importando os ícones de MaterialIcons para o ícone de voltar

export default function PetsScreen() {
  const [pet, setPet] = useState(null);
  const router = useRouter();  // Hook para navegação

  useEffect(() => {
    const carregarPet = async () => {
      try {
        // Recuperando os dados do pet armazenados
        const petData = await SecureStore.getItemAsync("pet");

        if (petData) {
          setPet(JSON.parse(petData));  // Armazenando os dados do pet
        }
      } catch (error) {
        console.error("Erro ao carregar os dados do pet", error);
      }
    };

    carregarPet();
  }, []);

  return (
    <View style={styles.container}>
      {/* Botão de Voltar no canto esquerdo */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}  // Navega para a tela anterior
      >
        <MaterialIcons name="arrow-back" size={30} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Pets</Text>
      {pet ? (
        <View>
          <Text>Nome: {pet.nome}</Text>
          <Text>Espécie: {pet.especie}</Text>
          <Text>Idade: {pet.idade}</Text>
        </View>
      ) : (
        <Text>Nenhum pet salvo.</Text>
      )}

      {/* Botão "+" para adicionar pet no canto direito */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-pet")} // Navegação para a página de adicionar pet
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    paddingTop: 50,
    position: "relative", // Necessário para o posicionamento absoluto dos botões
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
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
  addButton: {
    position: "absolute", // Posição absoluta para colocar no canto superior direito
    top: 40,
    right: 20,
    // backgroundColor: "#FFF",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5, // Sombras para destacar o botão
  },
  addButtonText: {
    fontSize: 36,
    color: "#348E91",
    fontWeight: "bold",
  },
});
