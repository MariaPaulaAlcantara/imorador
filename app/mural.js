import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

// Dados de exemplo para o mural
const exampleNews = [
  {
    id: '1',
    title: 'Manutenção do Elevador Social',
    content: 'O elevador social da Torre A entrará em manutenção preventiva no dia 28/05, das 09h às 12h. Utilize o elevador de serviço durante este período.',
    date: '25/05/2025',
    icon: 'elevator',
  },
  {
    id: '2',
    title: 'Coleta de Lixo Reciclável',
    content: 'Lembramos que a coleta de lixo reciclável ocorre todas as quartas-feiras pela manhã. Por favor, separe corretamente seus resíduos.',
    date: '24/05/2025',
    icon: 'recycling',
  },
  {
    id: '3',
    title: 'Reunião de Condomínio',
    content: 'A próxima reunião de condomínio será realizada no dia 05/06 às 19h30 no salão de festas. Sua presença é muito importante!',
    date: '22/05/2025',
    icon: 'groups',
  },
];

export default function MuralScreen() {
  const router = useRouter();

  const renderNewsItem = ({ item }) => (
    <View style={styles.card}>
      <MaterialIcons name={item.icon || 'article'} size={30} color="#00796B" style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDate}>Publicado em: {item.date}</Text>
        <Text style={styles.cardText}>{item.content}</Text>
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
        <Text style={styles.headerTitle}>Mural de Avisos</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={exampleNews}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="info-outline" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhum aviso no mural no momento.</Text>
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
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardIcon: {
    marginRight: 15,
    marginTop: 5, // Alinha melhor com o título
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardDate: {
    fontSize: 12,
    color: '#00796B',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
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
