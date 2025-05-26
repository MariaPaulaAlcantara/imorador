import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";
import { MaterialIcons } from '@expo/vector-icons';

// Chave para armazenar a lista de pets no SecureStore
const PETS_STORAGE_KEY = "petsList";

export default function AddPetScreen() {
  const [nome, setNome] = useState("");
  const [especie, setEspecie] = useState("");
  const [idade, setIdade] = useState("");
  const router = useRouter();

  const salvarPet = async () => {
    if (!nome.trim() || !especie.trim() || !idade.trim()) {
      Alert.alert("Campos incompletos", "Por favor, preencha todos os campos para adicionar o pet.");
      return;
    }

    // Cria o objeto do novo pet
    const newPet = {
      id: Date.now().toString(), // Adiciona um ID único baseado no timestamp
      nome: nome.trim(),
      especie: especie.trim(),
      idade: idade.trim(),
    };

    try {
      // 1. Recupera a lista existente de pets
      const existingPetsData = await SecureStore.getItemAsync(PETS_STORAGE_KEY);
      let petsList = [];
      if (existingPetsData) {
        petsList = JSON.parse(existingPetsData);
      }

      // 2. Adiciona o novo pet à lista
      petsList.push(newPet);

      // 3. Salva a lista atualizada no SecureStore
      await SecureStore.setItemAsync(PETS_STORAGE_KEY, JSON.stringify(petsList));

      Alert.alert("Sucesso!", "Pet adicionado com sucesso.");

      // Limpa os campos após salvar
      setNome("");
      setEspecie("");
      setIdade("");

      router.back(); // Volta para a tela de Pets após salvar
    } catch (error) {
      console.error("Erro ao salvar o pet:", error);
      Alert.alert("Erro", "Ocorreu um erro ao tentar salvar o pet. Tente novamente.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Adicionar Novo Pet</Text>
          <View style={{ width: 40 }} /> {/* Espaço para centralizar título */}
        </View>

        <View style={styles.container}>
          {/* Ícone decorativo */}
          <MaterialIcons name="pets" size={50} color="#00796B" style={{ marginBottom: 25 }} />

          {/* Input Nome com Ícone */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="badge" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nome do Pet"
              placeholderTextColor="#757575"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          {/* Input Espécie com Ícone */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="category" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Espécie (Ex: Cão, Gato)"
              placeholderTextColor="#757575"
              value={especie}
              onChangeText={setEspecie}
            />
          </View>

          {/* Input Idade com Ícone */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="cake" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Idade (Ex: 2 anos, 6 meses)"
              placeholderTextColor="#757575"
              value={idade}
              onChangeText={setIdade}
            />
          </View>

          {/* Botão Salvar com Ícone */}
          <TouchableOpacity style={styles.saveButton} onPress={salvarPet}>
            <MaterialIcons name="save" size={20} color="#FFFFFF" style={styles.buttonIcon} />
            <Text style={styles.saveButtonText}>Salvar Pet</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: "100%",
    height: 55,
    backgroundColor: "#FFFFFF",
    borderColor: "#B2DFDB",
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: "#004D40",
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#00796B",
    paddingVertical: 16,
    borderRadius: 12,
    width: "100%",
    marginTop: 20,
    elevation: 3,
  },
  buttonIcon: {
    marginRight: 8,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
