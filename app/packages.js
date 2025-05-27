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

// Dados de exemplo para encomendas
const examplePackages = [
  {
    id: '1',
    sender: 'Amazon',
    arrivalDate: '25/05/2025',
    code: 'BR123456789XY',
    status: 'Aguardando Retirada',
    retrievalCode: 'AZ789', // Código de retirada específico
  },
  {
    id: '2',
    sender: 'Mercado Livre',
    arrivalDate: '24/05/2025',
    code: 'ML987654321AB',
    status: 'Aguardando Retirada',
    retrievalCode: 'ML321',
  },
  {
    id: '3',
    sender: 'Correios',
    arrivalDate: '20/05/2025',
    code: 'CD112233445BR',
    status: 'Retirado',
    retrievalDate: '21/05/2025',
    // Sem retrievalCode pois já foi retirado
  },
];

export default function PackagesScreen() {
  const router = useRouter();

  const renderPackageItem = ({ item }) => (
    <View style={[styles.card, item.status === 'Aguardando Retirada' ? styles.waitingCard : styles.retrievedCard]}>
      <MaterialIcons name={item.status === 'Aguardando Retirada' ? 'inventory' : 'check-circle'} size={30} color={item.status === 'Aguardando Retirada' ? '#FFA000' : '#388E3C'} style={styles.cardIcon} />
      <View style={styles.cardContent}>
        <Text style={styles.cardSender}>Remetente: {item.sender}</Text>
        <Text style={styles.cardInfo}>Chegou em: {item.arrivalDate}</Text>
        {/* Exibe o código de rastreio normal */}
        <Text style={styles.cardInfo}>Rastreio: {item.code || 'Não informado'}</Text>

        {/* Exibe o CÓDIGO DE RETIRADA apenas se estiver Aguardando Retirada */}
        {item.status === 'Aguardando Retirada' && item.retrievalCode && (
          <View style={styles.retrievalCodeContainer}>
            <MaterialIcons name="vpn-key" size={16} color="#004D40" style={{ marginRight: 5 }} />
            <Text style={styles.retrievalCodeLabel}>Código para Retirada:</Text>
            <Text style={styles.retrievalCodeText}>{item.retrievalCode}</Text>
          </View>
        )}

        <Text style={[styles.cardStatus, item.status === 'Aguardando Retirada' ? styles.waitingText : styles.retrievedText]}>
          Status: {item.status}
        </Text>
        {item.status === 'Retirado' && item.retrievalDate && (
          <Text style={styles.retrievalDate}>Retirado em: {item.retrievalDate}</Text>
        )}
      </View>
      {/* Ícone de notificação removido ou pode ser usado para outra ação */}
      {/* {item.status === 'Aguardando Retirada' && ( */}
      {/*   <TouchableOpacity style={styles.notifyButton}> */}
      {/*      <MaterialIcons name="notifications-active" size={24} color="#00796B" /> */}
      {/*   </TouchableOpacity> */}
      {/* )} */}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Encomendas</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={examplePackages}
        renderItem={renderPackageItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="local-shipping" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhuma encomenda registrada no momento.</Text>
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
    alignItems: 'flex-start', // Alinha itens ao topo para melhor visualização do código
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
   waitingCard: {
    borderLeftColor: '#FFA000',
    borderLeftWidth: 5,
  },
  retrievedCard: {
    borderLeftColor: '#388E3C',
    borderLeftWidth: 5,
  },
  cardIcon: {
    marginRight: 15,
    marginTop: 5, // Ajuste para alinhar com o texto
  },
  cardContent: {
    flex: 1,
  },
  cardSender: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 5,
  },
  cardInfo: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 3,
  },
  retrievalCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2F7', // Fundo levemente destacado
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 5,
    alignSelf: 'flex-start', // Para não ocupar a largura toda
  },
  retrievalCodeLabel: {
    fontSize: 13,
    color: '#004D40',
    fontWeight: '500',
    marginRight: 5,
  },
  retrievalCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#004D40',
    backgroundColor: '#B2DFDB', // Fundo da tag do código
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8, // Aumentar espaço antes do status
  },
  waitingText: {
    color: '#FFA000',
  },
  retrievedText: {
    color: '#388E3C',
  },
  retrievalDate: {
    fontSize: 12,
    color: '#388E3C',
    marginTop: 3,
  },
  notifyButton: {
      padding: 5,
      marginLeft: 10,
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
