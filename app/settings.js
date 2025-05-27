import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';

// Chaves usadas no SecureStore
const KEYS_TO_CLEAR = {
  pets: 'petsList',
  reservations: 'userReservations',
  invitations: 'userInvitations',
  users: 'apartmentUsers',
};

export default function SettingsScreen() {
  const router = useRouter();

  // Função genérica para limpar dados com confirmação
  const clearData = async (key, label) => {
    Alert.alert(
      `Confirmar Limpeza - ${label}`,
      `Tem a certeza que deseja apagar todos os dados de ${label.toLowerCase()}? Esta ação não pode ser desfeita.`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: async () => {
            try {
              await SecureStore.deleteItemAsync(KEYS_TO_CLEAR[key]);
              Alert.alert('Sucesso', `Dados de ${label.toLowerCase()} foram apagados.`);
            } catch (error) {
              console.error(`Erro ao limpar dados de ${label}:`, error);
              Alert.alert('Erro', `Não foi possível apagar os dados de ${label.toLowerCase()}.`);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  // Função para limpar todos os dados
  const clearAllData = async () => {
    Alert.alert(
      'Confirmar Limpeza Total',
      'Tem a certeza que deseja apagar TODOS os dados locais (pets, reservas, convites, usuários)? Esta ação não pode ser desfeita.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Apagar Tudo',
          style: 'destructive',
          onPress: async () => {
            try {
              // Itera sobre todas as chaves conhecidas e apaga
              for (const key in KEYS_TO_CLEAR) {
                await SecureStore.deleteItemAsync(KEYS_TO_CLEAR[key]);
              }
              Alert.alert('Sucesso', 'Todos os dados locais foram apagados.');
            } catch (error) {
              console.error('Erro ao limpar todos os dados:', error);
              Alert.alert('Erro', 'Não foi possível apagar todos os dados locais.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Configurações</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Limpar Dados Locais</Text>
        <Text style={styles.sectionDescription}>
          Atenção: As ações abaixo apagarão permanentemente os dados armazenados localmente.
        </Text>

        {/* Botão Limpar Pets */}
        <TouchableOpacity style={styles.clearButton} onPress={() => clearData('pets', 'Pets')}>
          <MaterialIcons name="delete-sweep" size={24} color="#D32F2F" style={styles.buttonIcon} />
          <Text style={styles.clearButtonText}>Limpar Dados de Pets</Text>
        </TouchableOpacity>

        {/* Botão Limpar Reservas */}
        <TouchableOpacity style={styles.clearButton} onPress={() => clearData('reservations', 'Reservas')}>
          <MaterialIcons name="delete-sweep" size={24} color="#D32F2F" style={styles.buttonIcon} />
          <Text style={styles.clearButtonText}>Limpar Dados de Reservas</Text>
        </TouchableOpacity>

        {/* Botão Limpar Convites */}
        <TouchableOpacity style={styles.clearButton} onPress={() => clearData('invitations', 'Convites')}>
          <MaterialIcons name="delete-sweep" size={24} color="#D32F2F" style={styles.buttonIcon} />
          <Text style={styles.clearButtonText}>Limpar Dados de Convites</Text>
        </TouchableOpacity>

        {/* Botão Limpar Usuários */}
        <TouchableOpacity style={styles.clearButton} onPress={() => clearData('users', 'Usuários do Apartamento')}>
          <MaterialIcons name="delete-sweep" size={24} color="#D32F2F" style={styles.buttonIcon} />
          <Text style={styles.clearButtonText}>Limpar Usuários do Apartamento</Text>
        </TouchableOpacity>

        {/* Divisor */}
        <View style={styles.divider} />

        {/* Botão Limpar Tudo */}
        <TouchableOpacity style={[styles.clearButton, styles.clearAllButton]} onPress={clearAllData}>
          <MaterialIcons name="delete-forever" size={24} color="#FFFFFF" style={styles.buttonIcon} />
          <Text style={[styles.clearButtonText, styles.clearAllButtonText]}>Limpar Todos os Dados Locais</Text>
        </TouchableOpacity>

      </ScrollView>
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
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 25,
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    borderColor: '#FFCDD2', // Borda vermelha clara
    borderWidth: 1,
  },
  buttonIcon: {
    marginRight: 15,
  },
  clearButtonText: {
    fontSize: 16,
    color: '#D32F2F', // Texto vermelho
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#BDBDBD',
    marginVertical: 20,
  },
  clearAllButton: {
    backgroundColor: '#D32F2F', // Fundo vermelho
    borderColor: '#D32F2F',
  },
  clearAllButtonText: {
    color: '#FFFFFF', // Texto branco
  },
});

