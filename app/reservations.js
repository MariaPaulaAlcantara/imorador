import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const availableSpaces = [
  {
    id: '1',
    name: 'Piscina',
    icon: 'pool',
    image: 'https://via.placeholder.com/150/80DEEA/004D40?text=Piscina',
    description: 'Área de lazer com piscina aquecida.',
  },
  {
    id: '2',
    name: 'Salão de Festa',
    icon: 'celebration',
    image: 'https://via.placeholder.com/150/FFCC80/BF360C?text=Salão',
    description: 'Espaço amplo para eventos e comemorações.',
  },
  {
    id: '3',
    name: 'Churrasqueira',
    icon: 'outdoor-grill',
    image: 'https://via.placeholder.com/150/FFAB91/BF360C?text=Churrasqueira',
    description: 'Área gourmet com churrasqueira e mesas.',
  },
  {
    id: '4',
    name: 'Quadra Poliesportiva',
    icon: 'sports-soccer',
    image: 'https://via.placeholder.com/150/C5E1A5/33691E?text=Quadra',
    description: 'Quadra para prática de diversos esportes.',
  },
];

export default function ReservationsScreen() {
  const router = useRouter();

  const handleSelectSpace = (space) => {
    router.push({ pathname: '/reservation-calendar', params: { spaceId: space.id, spaceName: space.name } });
  };

  const renderSpaceItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleSelectSpace(item)}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
           <MaterialIcons name={item.icon} size={24} color="#00796B" style={styles.cardIcon} />
           <Text style={styles.cardTitle}>{item.name}</Text>
        </View>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <View style={styles.reserveButton}>
            <Text style={styles.reserveButtonText}>Ver disponibilidade</Text>
            <MaterialIcons name="chevron-right" size={20} color="#FFFFFF" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reservar Espaço</Text>
        {/* Botão para ver Minhas Reservas */}
        <TouchableOpacity style={styles.myReservationsNavButton} onPress={() => router.push('/my-reservations')}>
             <MaterialIcons name="event-note" size={28} color="#004D40" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={availableSpaces}
        renderItem={renderSpaceItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={() => (
            <Text style={styles.listHeaderText}>Selecione o espaço que deseja reservar:</Text>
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
    width: 40, // Definir largura para alinhar com o botão da direita
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004D40',
    textAlign: 'center',
    flex: 1, // Ocupa o espaço central
  },
  myReservationsNavButton: {
      padding: 5,
      width: 40, // Definir largura igual ao botão de voltar
      alignItems: 'flex-end',
  },
  listContainer: {
    padding: 20,
  },
  listHeaderText: {
      fontSize: 16,
      color: '#004D40',
      marginBottom: 15,
      fontWeight: '500',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardContent: {
    padding: 15,
  },
  cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
  },
  cardIcon: {
      marginRight: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40',
    flex: 1,
  },
  cardDescription: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 15,
    lineHeight: 18,
  },
  reserveButton: {
      backgroundColor: '#00796B',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-start',
  },
  reserveButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
      marginRight: 5,
  },
});
