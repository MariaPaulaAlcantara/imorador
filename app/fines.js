import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList, // Usar FlatList para listas
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

// Dados de exemplo para multas
const exampleFines = [
  {
    id: '1',
    reason: 'Barulho excessivo após as 22h',
    value: 'R$ 150,00',
    date: '15/05/2025',
    status: 'Pendente',
  },
  {
    id: '2',
    reason: 'Uso indevido da área comum (churrasqueira)',
    value: 'R$ 200,00',
    date: '02/05/2025',
    status: 'Paga',
  },
  {
    id: '3',
    reason: 'Vazamento não comunicado',
    value: 'R$ 100,00',
    date: '20/04/2025',
    status: 'Paga',
  },
];

export default function FinesScreen() {
  const router = useRouter();

  const renderFineItem = ({ item }) => (
    <View style={[styles.card, item.status === 'Pendente' ? styles.pendingCard : styles.paidCard]}>
      <MaterialIcons name="receipt-long" size={24} color={item.status === 'Pendente' ? '#D32F2F' : '#388E3C'} style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardReason}>{item.reason}</Text>
        <Text style={styles.cardDetails}>Valor: {item.value} - Data: {item.date}</Text>
        <Text style={[styles.cardStatus, item.status === 'Pendente' ? styles.pendingText : styles.paidText]}>
          Status: {item.status}
        </Text>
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
        <Text style={styles.headerTitle}>Multas</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={exampleFines}
        renderItem={renderFineItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="check-circle-outline" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhuma multa registrada.</Text>
          </View>
        )}
      />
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
  listContainer: {
    padding: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    alignItems: 'center',
  },
  pendingCard: {
    borderColor: '#FFA000', // Amarelo para pendente
    borderLeftWidth: 5,
  },
  paidCard: {
    borderColor: '#388E3C', // Verde para paga
    borderLeftWidth: 5,
  },
  cardIcon: {
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardReason: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardDetails: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 5,
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  pendingText: {
    color: '#D32F2F', // Vermelho para pendente
  },
  paidText: {
    color: '#388E3C', // Verde para paga
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00796B',
    marginTop: 15,
    textAlign: 'center',
  },
});
