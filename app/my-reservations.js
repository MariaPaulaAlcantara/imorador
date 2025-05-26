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

// Chave para armazenar/recuperar as reservas do usuário
const RESERVATIONS_KEY = 'userReservations';

export default function MyReservationsScreen() {
  const router = useRouter();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Função para carregar as reservas do usuário
  const loadReservations = useCallback(async () => {
    setLoading(true);
    try {
      const reservationsData = await SecureStore.getItemAsync(RESERVATIONS_KEY);
      if (reservationsData) {
        // Ordenar reservas por data (opcional, mas útil)
        const parsedReservations = JSON.parse(reservationsData);
        parsedReservations.sort((a, b) => new Date(a.date) - new Date(b.date));
        setReservations(parsedReservations);
      } else {
        setReservations([]);
      }
    } catch (error) {
      console.error("Erro ao carregar minhas reservas:", error);
      Alert.alert("Erro", "Não foi possível carregar suas reservas.");
      setReservations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Recarrega as reservas quando a tela ganha foco
  useFocusEffect(loadReservations);

  // Função para renderizar cada item de reserva
  const renderReservationItem = ({ item }) => (
    <View style={styles.card}>
      <MaterialIcons name="event-available" size={30} color="#00796B" style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardSpaceName}>{item.spaceName}</Text>
        <Text style={styles.cardDate}>Data: {item.date}</Text>
        {/* Adicionar botão para cancelar reserva futuramente? */}
        {/* <TouchableOpacity style={styles.cancelButton}> */}
        {/*   <MaterialIcons name="cancel" size={24} color="#D32F2F" /> */}
        {/* </TouchableOpacity> */}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        {/* Botão de voltar pode ir para o menu principal ou para a tela de seleção de espaços */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minhas Reservas</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00796B" />
        </View>
      ) : (
        <FlatList
          data={reservations}
          renderItem={renderReservationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="event-busy" size={60} color="#00796B" />
              <Text style={styles.emptyText}>Você ainda não possui reservas.</Text>
              <Text style={styles.emptySubText}>Vá para a seção de Reservas no menu para agendar um espaço.</Text>
            </View>
          )}
        />
      )}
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
  cardSpaceName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardDate: {
    fontSize: 15,
    color: '#00796B',
  },
  cancelButton: {
    position: 'absolute',
    right: 0,
    top: 0,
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
});
