import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator, // Para indicar carregamento
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { useRouter, useFocusEffect } from "expo-router"; // Adicionar useFocusEffect
import { MaterialIcons } from '@expo/vector-icons';

export default function PetsScreen() {
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true); // Estado de carregamento
  const router = useRouter();

  // Função para carregar o pet
  const carregarPet = async () => {
    setLoading(true);
    try {
      const petData = await SecureStore.getItemAsync("pet");
      if (petData) {
        setPet(JSON.parse(petData));
      } else {
        setPet(null); // Garante que o estado é null se não houver pet
      }
    } catch (error) {
      console.error("Erro ao carregar os dados do pet", error);
      setPet(null);
    } finally {
      setLoading(false);
    }
  };

  // Usar useFocusEffect para recarregar quando a tela recebe foco
  useFocusEffect(
    React.useCallback(() => {
      carregarPet();
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()} // Navega para a tela anterior
        >
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Pets</Text>
        {/* Espaço reservado para manter o título centralizado se necessário */}
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color="#00796B" />
        ) : pet ? (
          <View style={styles.petCard}>
            <MaterialIcons name="pets" size={40} color="#00796B" style={styles.petIcon} />
            <Text style={styles.petName}>{pet.nome}</Text>
            <Text style={styles.petInfo}>Espécie: {pet.especie}</Text>
            <Text style={styles.petInfo}>Idade: {pet.idade}</Text>
            {/* Poderia adicionar um botão de editar/excluir aqui */}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="sentiment-dissatisfied" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhum pet cadastrado ainda.</Text>
            <Text style={styles.emptySubText}>Adicione seu primeiro pet clicando no botão +</Text>
          </View>
        )}
      </View>

      {/* Botão Flutuante para Adicionar Pet */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-pet")} // Navegação para a página de adicionar pet
      >
        <MaterialIcons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E0F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: StatusBar.currentHeight || 40,
    paddingBottom: 15,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  backButton: {
    padding: 5, // Área de toque maior
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004D40',
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  petCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  petIcon: {
    marginBottom: 15,
  },
  petName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 10,
  },
  petInfo: {
    fontSize: 16,
    color: '#00796B',
    marginBottom: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00796B',
    marginTop: 15,
    textAlign: 'center',
  },
   emptySubText: {
    fontSize: 14,
    color: '#004D40',
    marginTop: 10,
    textAlign: 'center',
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#00796B", // Cor principal
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8, // Sombra mais forte para destacar
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
