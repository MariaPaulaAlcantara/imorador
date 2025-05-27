import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';

// Chave para armazenar/recuperar os convites do usuário
const INVITATIONS_KEY = 'userInvitations';

export default function InvitationsScreen() {
  const router = useRouter();
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Função para carregar os convites do usuário
  const loadInvitations = useCallback(async () => {
    setLoading(true);
    try {
      const invitationsData = await SecureStore.getItemAsync(INVITATIONS_KEY);
      if (invitationsData) {
        setInvitations(JSON.parse(invitationsData));
      } else {
        setInvitations([]);
      }
    } catch (error) {
      console.error("Erro ao carregar convites:", error);
      Alert.alert("Erro", "Não foi possível carregar seus convites.");
      setInvitations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Recarrega os convites quando a tela ganha foco
  useFocusEffect(loadInvitations);

  // Função para renderizar cada item de convite
  const renderInvitationItem = ({ item }) => (
    <View style={styles.card}>
      <MaterialIcons name="person" size={30} color="#1976D2" style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardGuestName}>{item.guestName}</Text>
        <Text style={styles.cardGuestCPF}>CPF: {item.guestCPF}</Text>
        {/* Adicionar botão para remover convite futuramente? */}
        {/* <TouchableOpacity style={styles.deleteButton}> */}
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
        <Text style={styles.headerTitle}>Meus Convites</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00796B" />
        </View>
      ) : (
        <FlatList
          data={invitations}
          renderItem={renderInvitationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="no-accounts" size={60} color="#00796B" />
              <Text style={styles.emptyText}>Nenhum convite ativo.</Text>
              <Text style={styles.emptySubText}>Clique no botão + para adicionar um novo convite.</Text>
            </View>
          )}
        />
      )}

      {/* Botão Flutuante para Adicionar Convite */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/add-invitation')} // Navega para a tela de adicionar convite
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
    paddingBottom: 100, // Espaço para o botão flutuante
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
  cardGuestName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardGuestCPF: {
    fontSize: 15,
    color: '#1976D2', // Cor azul para CPF
  },
  deleteButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    padding: 10,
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

