import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Image, // Para exibir avatares
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

// Dados de exemplo para usuários (moradores/funcionários)
const exampleUsers = [
  {
    id: '1',
    name: 'Carlos Silva',
    // unit: 'Apto 101',
    type: 'Proprietário(a)', // Alterado para Morador para consistência
    avatar: 'https://via.placeholder.com/100/00796B/FFFFFF?text=CS', // Placeholder avatar
  },
  {
    id: '2',
    name: 'Ana Pereira',
    // unit: 'Apto 305',
    type: 'Morador',
    avatar: 'https://via.placeholder.com/100/004D40/FFFFFF?text=AP',
  },
  {
    id: '3',
    name: 'João',
    // unit: 'Portaria',
    type: 'Funcionário',
    avatar: 'https://via.placeholder.com/100/BBDEFB/0D47A1?text=JC', // Cor do avatar ajustada para azul
  },
   {
    id: '4',
    name: 'Sofia Mendes',
    // unit: 'Apto 502',
    type: 'Morador',
    avatar: 'https://via.placeholder.com/100/80CBC4/FFFFFF?text=SM',
  },
];

export default function UsersScreen() {
  const router = useRouter();

  const renderUserItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.cardContent}>
        <Text style={styles.userName}>{item.name}</Text>
        {/* <Text style={styles.userInfo}>Unidade: {item.unit}</Text> */}
        {/* Aplica o estilo correto baseado no tipo */}
        <Text style={[styles.userType, item.type == 'Morador' || item.type == "Proprietário(a)" ? styles.residentType : styles.employeeType]}>
          {item.type}
        </Text>
      </View>
      {/* Poderia adicionar um botão de contato/detalhes */}
      <TouchableOpacity style={styles.detailsButton}>
         <MaterialIcons name="chevron-right" size={24} color="#00796B" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Usuários</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={exampleUsers}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="people-outline" size={60} color="#00796B" />
            <Text style={styles.emptyText}>Nenhum usuário encontrado.</Text>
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
  },
  cardContent: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 3,
  },
  userInfo: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 3,
  },
  userType: {
    fontSize: 12,
    fontWeight: '500',
    paddingVertical: 3, // Ajuste leve no padding
    paddingHorizontal: 8,
    borderRadius: 5,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
  residentType: { // Mantém o estilo para Morador (antigo Proprietário)
    backgroundColor: '#B2DFDB', // Verde claro
    color: '#004D40', // Verde escuro
  },
  employeeType: { // Novo estilo para Funcionário
    backgroundColor: '#BBDEFB', // Azul claro
    color: '#0D47A1', // Azul escuro
  },
  detailsButton: {
    padding: 5,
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
