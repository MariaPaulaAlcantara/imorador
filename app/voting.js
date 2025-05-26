import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  ScrollView, // Pode ser útil se houver muitos detalhes
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

// Dados de exemplo para votações
const exampleVotes = [
  {
    id: '1',
    title: 'Pintura da fachada do Bloco B',
    description: 'Votação para aprovar o orçamento da pintura externa do Bloco B.',
    endDate: '30/05/2025',
    status: 'Aberta',
    options: ['Aprovar', 'Rejeitar'],
    result: null,
  },
  {
    id: '2',
    title: 'Instalação de bicicletário',
    description: 'Votação para decidir sobre a instalação de um novo bicicletário na área comum.',
    endDate: '15/05/2025',
    status: 'Encerrada',
    options: ['Sim', 'Não'],
    result: { Sim: 80, Não: 20 }, // Exemplo de resultado em %
  },
  {
    id: '3',
    title: 'Alteração do horário da piscina',
    description: 'Proposta para alterar o horário de funcionamento da piscina aos domingos.',
    endDate: '10/04/2025',
    status: 'Encerrada',
    options: ['Manter atual', 'Ampliar até 20h'],
    result: { 'Manter atual': 45, 'Ampliar até 20h': 55 },
  },
];

export default function VotingScreen() {
  const router = useRouter();

  const renderVoteItem = ({ item }) => (
    <View style={[styles.card, item.status === 'Aberta' ? styles.openCard : styles.closedCard]}>
      <MaterialIcons name={item.status === 'Aberta' ? 'how-to-vote' : 'check-circle-outline'} size={30} color={item.status === 'Aberta' ? '#1976D2' : '#388E3C'} style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <Text style={styles.cardEndDate}>Encerra em: {item.endDate}</Text>
        <Text style={[styles.cardStatus, item.status === 'Aberta' ? styles.openText : styles.closedText]}>
          Status: {item.status}
        </Text>
        {item.status === 'Encerrada' && item.result && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Resultado:</Text>
            {Object.entries(item.result).map(([option, percentage]) => (
              <Text key={option} style={styles.resultText}>{option}: {percentage}%</Text>
            ))}
          </View>
        )}
      </View>
      {item.status === 'Aberta' && (
         <TouchableOpacity style={styles.voteButton}>
           <Text style={styles.voteButtonText}>Votar</Text>
         </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Votações</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={exampleVotes}
        renderItem={renderVoteItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="poll" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhuma votação ativa ou encerrada recentemente.</Text>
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
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    flexDirection: 'row',
    alignItems: 'flex-start', // Alinha ícone no topo
  },
  openCard: {
    borderLeftColor: '#1976D2', // Azul para aberta
    borderLeftWidth: 5,
  },
  closedCard: {
    borderLeftColor: '#388E3C', // Verde para encerrada
    borderLeftWidth: 5,
  },
  cardIcon: {
    marginRight: 15,
    marginTop: 3, // Ajuste vertical do ícone
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
    lineHeight: 18,
  },
  cardEndDate: {
    fontSize: 12,
    color: '#00796B',
    marginBottom: 8,
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  openText: {
    color: '#1976D2',
  },
  closedText: {
    color: '#388E3C',
  },
  resultsContainer: {
    marginTop: 5,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  resultsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 13,
    color: '#333333',
  },
  voteButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginLeft: 10, // Espaço entre conteúdo e botão
    alignSelf: 'center', // Centraliza verticalmente
  },
  voteButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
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
