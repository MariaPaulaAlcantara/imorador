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

// Chave para armazenar/recuperar os usuários do apartamento
const USERS_KEY = 'apartmentUsers';

export default function AddUserScreen() {
  const [name, setName] = useState("");
  const [profile, setProfile] = useState(null); // Perfil: 'Familiar' ou 'Funcionário'
  const router = useRouter();

  const saveUser = async () => {
    if (!name.trim() || !profile) {
      Alert.alert("Campos incompletos", "Por favor, preencha o nome e selecione o perfil do usuário.");
      return;
    }

    const newUser = {
      id: Date.now().toString(), // ID único
      name: name.trim(),
      profile: profile,
      // Avatar pode ser gerado na listagem ou adicionado aqui futuramente
    };

    try {
      const existingUsersData = await SecureStore.getItemAsync(USERS_KEY);
      let usersList = [];
      if (existingUsersData) {
        usersList = JSON.parse(existingUsersData);
      }
      usersList.push(newUser);
      await SecureStore.setItemAsync(USERS_KEY, JSON.stringify(usersList));

      Alert.alert("Sucesso!", "Usuário cadastrado com sucesso.");
      setName("");
      setProfile(null);
      router.back(); // Volta para a tela de listagem de usuários
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      Alert.alert("Erro", "Ocorreu um erro ao tentar salvar o usuário. Tente novamente.");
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
          <Text style={styles.headerTitle}>Adicionar Usuário</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.container}>
          <MaterialIcons name="person-add" size={50} color="#00796B" style={{ marginBottom: 25 }} />

          {/* Input Nome */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="person" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nome Completo"
              placeholderTextColor="#757575"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Seleção de Perfil */}
          <Text style={styles.profileLabel}>Selecione o Perfil:</Text>
          <View style={styles.profileSelectionContainer}>
            <TouchableOpacity
              style={[styles.profileButton, profile === 'Familiar' && styles.profileButtonSelected]}
              onPress={() => setProfile('Familiar')}
            >
              <MaterialIcons name="family-restroom" size={20} color={profile === 'Familiar' ? '#FFFFFF' : '#1B5E20'} style={styles.profileIcon} />
              <Text style={[styles.profileButtonText, profile === 'Familiar' && styles.profileButtonTextSelected]}>Familiar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.profileButton, profile === 'Funcionário' && styles.profileButtonSelected]}
              onPress={() => setProfile('Funcionário')}
            >
              <MaterialIcons name="engineering" size={20} color={profile === 'Funcionário' ? '#FFFFFF' : '#0D47A1'} style={styles.profileIcon} />
              <Text style={[styles.profileButtonText, profile === 'Funcionário' && styles.profileButtonTextSelected]}>Funcionário</Text>
            </TouchableOpacity>
          </View>

          {/* Botão Salvar */}
          <TouchableOpacity style={styles.saveButton} onPress={saveUser}>
            <MaterialIcons name="save" size={20} color="#FFFFFF" style={styles.buttonIcon} />
            <Text style={styles.saveButtonText}>Salvar Usuário</Text>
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
  profileLabel: {
    fontSize: 16,
    color: '#004D40',
    fontWeight: '500',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  profileSelectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BDBDBD', // Cinza claro para borda padrão
    backgroundColor: '#FFFFFF',
  },
  profileButtonSelected: {
    backgroundColor: '#00796B', // Verde quando selecionado
    borderColor: '#00796B',
  },
  profileIcon: {
    marginRight: 8,
  },
  profileButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#424242', // Cor padrão do texto
  },
  profileButtonTextSelected: {
    color: '#FFFFFF', // Branco quando selecionado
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
