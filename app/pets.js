import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList, // Usar FlatList para listar os pets
  ActivityIndicator,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { useRouter, useFocusEffect } from "expo-router";
import { MaterialIcons } from '@expo/vector-icons';

// Chave para armazenar a lista de pets no SecureStore
const PETS_STORAGE_KEY = "petsList";

export default function PetsScreen() {
  const [pets, setPets] = useState([]); // Estado para armazenar a lista de pets
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Função para carregar a lista de pets
  const loadPets = async () => {
    setLoading(true);
    try {
      const petsData = await SecureStore.getItemAsync(PETS_STORAGE_KEY);
      if (petsData) {
        setPets(JSON.parse(petsData));
      } else {
        setPets([]); // Inicia com array vazio se não houver dados
      }
    } catch (error) {
      console.error("Erro ao carregar a lista de pets", error);
      setPets([]);
    } finally {
      setLoading(false);
    }
  };

  // Usar useFocusEffect para recarregar a lista quando a tela recebe foco
  useFocusEffect(
    React.useCallback(() => {
      loadPets();
    }, [])
  );

  // Renderiza cada item da lista de pets
  const renderPetItem = ({ item }) => (
    <View style={styles.card}>
       <MaterialIcons name="pets" size={30} color="#00796B" style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.petName}>{item.nome}</Text>
        <Text style={styles.petInfo}>Espécie: {item.especie}</Text>
        <Text style={styles.petInfo}>Idade: {item.idade}</Text>
        {/* Adicionar botão de excluir futuramente? */}
        {/* <TouchableOpacity onPress={() => deletePet(item.id)} style={styles.deleteButton}> */}
        {/*   <MaterialIcons name="delete-outline" size={24} color="#D32F2F" /> */}
        {/* </TouchableOpacity> */}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Pets</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
           <ActivityIndicator size="large" color="#00796B" />
        </View>
      ) : (
        <FlatList
          data={pets}
          renderItem={renderPetItem}
          keyExtractor={(item, index) => item.id || index.toString()} // Usar ID se disponível, senão index
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="sentiment-dissatisfied" size={60} color="#00796B" />
              <Text style={styles.emptyText}>Nenhum pet cadastrado ainda.</Text>
              <Text style={styles.emptySubText}>Adicione seu primeiro pet clicando no botão +</Text>
            </View>
          )}
        />
      )}

      {/* Botão Flutuante para Adicionar Pet */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-pet")} // Navega para a página de adicionar pet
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
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004D40',
  },
  loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100, // Espaço para o botão flutuante não cobrir o último item
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardIcon: {
      marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  petName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  petInfo: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 3,
  },
  deleteButton: {
      position: 'absolute',
      right: 15,
      top: 15,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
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
    backgroundColor: "#00796B",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
