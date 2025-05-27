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

// Chave para armazenar/recuperar os convites do usuário
const INVITATIONS_KEY = 'userInvitations';

export default function AddInvitationScreen() {
  const [guestName, setGuestName] = useState("");
  const [guestCPF, setGuestCPF] = useState("");
  const router = useRouter();

  // Função para formatar CPF (opcional, mas útil)
  const formatCPF = (value) => {
    const cpf = value.replace(/\D/g, ''); // Remove tudo que não é dígito
    if (cpf.length <= 11) {
      return cpf
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    return guestCPF; // Retorna o valor anterior se exceder 11 dígitos
  };

  const handleCPFChange = (text) => {
    setGuestCPF(formatCPF(text));
  };

  const saveInvitation = async () => {
    const cleanCPF = guestCPF.replace(/\D/g, ''); // CPF sem formatação

    if (!guestName.trim() || !cleanCPF) {
      Alert.alert("Campos incompletos", "Por favor, preencha o nome e o CPF do convidado.");
      return;
    }

    if (cleanCPF.length !== 11) {
        Alert.alert("CPF inválido", "O CPF deve conter 11 dígitos.");
        return;
    }

    const newInvitation = {
      id: Date.now().toString(), // ID único
      guestName: guestName.trim(),
      guestCPF: guestCPF, // Salva o CPF formatado para exibição
    };

    try {
      const existingInvitationsData = await SecureStore.getItemAsync(INVITATIONS_KEY);
      let invitationsList = [];
      if (existingInvitationsData) {
        invitationsList = JSON.parse(existingInvitationsData);
      }
      invitationsList.push(newInvitation);
      await SecureStore.setItemAsync(INVITATIONS_KEY, JSON.stringify(invitationsList));

      Alert.alert("Sucesso!", "Convite cadastrado com sucesso.");
      setGuestName("");
      setGuestCPF("");
      router.back(); // Volta para a tela de listagem de convites
    } catch (error) {
      console.error("Erro ao salvar convite:", error);
      Alert.alert("Erro", "Ocorreu um erro ao tentar salvar o convite. Tente novamente.");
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
          <Text style={styles.headerTitle}>Cadastrar Convite</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.container}>
          <MaterialIcons name="person-add-alt" size={50} color="#00796B" style={{ marginBottom: 25 }} />

          <View style={styles.inputContainer}>
            <MaterialIcons name="person-outline" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nome Completo do Convidado"
              placeholderTextColor="#757575"
              value={guestName}
              onChangeText={setGuestName}
            />
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons name="badge" size={24} color="#757575" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="CPF do Convidado (apenas números)"
              placeholderTextColor="#757575"
              value={guestCPF}
              onChangeText={handleCPFChange}
              keyboardType="numeric"
              maxLength={14} // 11 números + 2 pontos + 1 traço
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={saveInvitation}>
            <MaterialIcons name="save" size={20} color="#FFFFFF" style={styles.buttonIcon} />
            <Text style={styles.saveButtonText}>Salvar Convite</Text>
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
