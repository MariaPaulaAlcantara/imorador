import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';

// Chave para armazenar/recuperar os usuários do apartamento
const USERS_KEY = 'apartmentUsers';

// Função para gerar um avatar placeholder simples baseado nas iniciais
const generateAvatarUrl = (name) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
  // Cores aleatórias simples para fundo e texto (pode ser melhorado)
  const bgColor = ['00796B', '004D40', '1976D2', 'BF360C', '33691E'][Math.floor(Math.random() * 5)];
  const textColor = 'FFFFFF';
  return `https://via.placeholder.com/100/${bgColor}/${textColor}?text=${initials}`;
};

export default function UsersScreen() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Função para carregar os usuários do apartamento
  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const usersData = await SecureStore.getItemAsync(USERS_KEY);
      if (usersData) {
        setUsers(JSON.parse(usersData));
      } else {
        setUsers([]); // Inicia vazio se não houver dados
      }
    } catch (error) {
      console.error("Erro ao carregar usuários do apartamento:", error);
      Alert.alert("Erro", "Não foi possível carregar os usuários.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Recarrega os usuários quando a tela ganha foco
  useFocusEffect(loadUsers);

  const renderUserItem = ({ item }) => (
    <View style={styles.card}>
      {/* Usa o avatar gerado ou um padrão */}
      <Image source={{ uri: item.avatar || generateAvatarUrl(item.name) }} style={styles.avatar} />
      <View style={styles.cardContent}>
        <Text style={styles.userName}>{item.name}</Text>
        {/* Aplica o estilo correto baseado no perfil */}
        <Text style={[styles.userType, getProfileStyle(item.profile)]}>
          {item.profile} {/* Exibe o perfil: Familiar, Funcionário */}
        </Text>
      </View>
      {/* Botão de detalhes/editar (opcional) */}
      {/* <TouchableOpacity style={styles.detailsButton}> */}
      {/*    <MaterialIcons name="chevron-right" size={24} color="#00796B" /> */}
      {/* </TouchableOpacity> */}
    </View>
  );

  // Função auxiliar para obter o estilo da etiqueta de perfil
  const getProfileStyle = (profile) => {
    switch (profile) {
      case 'Familiar':
        return styles.familyProfile; // Estilo para Familiar
      case 'Funcionário':
        return styles.employeeProfile; // Estilo para Funcionário
      default:
        return styles.defaultProfile; // Estilo padrão
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Usuários do Apartamento</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00796B" />
        </View>
      ) : (
        <FlatList
          data={users}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="people-outline" size={60} color="#00796B" />
              <Text style={styles.emptyText}>Nenhum usuário cadastrado.</Text>
              <Text style={styles.emptySubText}>Clique no botão + para adicionar familiares ou funcionários.</Text>
            </View>
          )}
        />
      )}

      {/* Botão Flutuante para Adicionar Usuário */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/add-user')} // Navega para a tela de adicionar usuário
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
    fontSize: 18, // Ajustado para caber texto maior
    fontWeight: 'bold',
    color: '#004D40',
    textAlign: 'center',
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100, // Espaço para botão flutuante
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
    backgroundColor: '#B2DFDB', // Cor de fundo padrão para avatar
  },
  cardContent: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5, // Aumentar espaço para o perfil
  },
  userType: {
    fontSize: 12,
    fontWeight: '500',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 5,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
  familyProfile: { // Estilo para Familiar
    backgroundColor: '#C8E6C9', // Verde mais claro
    color: '#1B5E20', // Verde escuro
  },
  employeeProfile: { // Estilo para Funcionário
    backgroundColor: '#BBDEFB', // Azul claro
    color: '#0D47A1', // Azul escuro
  },
  defaultProfile: { // Estilo padrão caso não seja nenhum dos anteriores
      backgroundColor: '#E0E0E0', // Cinza
      color: '#424242',
  },
  detailsButton: {
    padding: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 30,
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
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#00796B',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
