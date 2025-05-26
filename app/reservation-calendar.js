import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import * as SecureStore from 'expo-secure-store'; // Importar SecureStore

// Configuração de localidade para Português
LocaleConfig.locales['pt-br'] = {
  monthNames: ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],
  monthNamesShort: ['Jan.','Fev.','Mar.','Abr.','Mai.','Jun.','Jul.','Ago.','Set.','Out.','Nov.','Dez.'],
  dayNames: ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],
  dayNamesShort: ['DOM','SEG','TER','QUA','QUI','SEX','SÁB'],
  today: "Hoje"
};
LocaleConfig.defaultLocale = 'pt-br';

// Chave para armazenar as reservas do usuário
const RESERVATIONS_KEY = 'userReservations';

// Simulação de datas já reservadas por outros (poderia vir de API)
const getGloballyBookedDates = (spaceId) => {
  const baseBooked = {
    '2025-06-10': { marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } } },
    '2025-06-15': { marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } } },
    '2025-06-22': { marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } } },
  };
  if (spaceId === '2') { baseBooked['2025-06-11'] = { marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } } }; }
  if (spaceId === '3') { baseBooked['2025-06-16'] = { marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } } }; }
  return baseBooked;
};

export default function ReservationCalendarScreen() {
  const router = useRouter();
  const { spaceId, spaceName } = useLocalSearchParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [markedDates, setMarkedDates] = useState({});

  // Carrega as datas marcadas (globais + do usuário) ao iniciar
  useEffect(() => {
    const loadDates = async () => {
      const globallyBooked = getGloballyBookedDates(spaceId);
      // Aqui poderíamos carregar as reservas do usuário do SecureStore e mesclar
      // Por enquanto, usamos apenas as globais simuladas
      setMarkedDates(globallyBooked);
    };
    loadDates();
  }, [spaceId]);

  const handleDayPress = (day) => {
    if (markedDates[day.dateString]?.disabled) {
      Alert.alert("Data Indisponível", "Esta data já está reservada.");
      return;
    }
    const newMarked = { ...getGloballyBookedDates(spaceId) };
    if (selectedDate && !newMarked[selectedDate]) {
      newMarked[selectedDate] = { selected: false };
    } else if (selectedDate) {
      newMarked[selectedDate] = { ...newMarked[selectedDate], selected: false };
    }
    newMarked[day.dateString] = {
      ...newMarked[day.dateString],
      selected: true,
      selectedColor: '#00796B',
      customStyles: { container: { backgroundColor: '#00796B' }, text: { color: 'white', fontWeight: 'bold' } }
    };
    setSelectedDate(day.dateString);
    setMarkedDates(newMarked);
  };

  // Função para salvar a reserva
  const saveReservation = async (newReservation) => {
    try {
      const existingReservationsData = await SecureStore.getItemAsync(RESERVATIONS_KEY);
      let reservationsList = [];
      if (existingReservationsData) {
        reservationsList = JSON.parse(existingReservationsData);
      }
      reservationsList.push(newReservation);
      await SecureStore.setItemAsync(RESERVATIONS_KEY, JSON.stringify(reservationsList));
      return true;
    } catch (error) {
      console.error("Erro ao salvar reserva:", error);
      Alert.alert("Erro", "Não foi possível salvar a reserva. Tente novamente.");
      return false;
    }
  };

  const handleConfirmReservation = () => {
    if (!selectedDate) {
      Alert.alert("Selecione uma data", "Por favor, escolha uma data no calendário para reservar.");
      return;
    }

    Alert.alert(
      "Confirmar Reserva?",
      `Deseja reservar ${spaceName} para o dia ${selectedDate}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Confirmar",
          onPress: async () => {
            const newReservation = {
              id: Date.now().toString(), // ID único para a reserva
              spaceId: spaceId,
              spaceName: spaceName,
              date: selectedDate,
            };

            const success = await saveReservation(newReservation);

            if (success) {
              Alert.alert("Reserva Confirmada!", `Espaço ${spaceName} reservado com sucesso para ${selectedDate}!`);
              // Atualiza as datas marcadas para incluir a nova reserva (simulação)
              const updatedMarked = { ...markedDates };
              updatedMarked[selectedDate] = {
                 marked: true, dotColor: '#E57373', disabled: true, disableTouchEvent: true, customStyles: { container: { backgroundColor: '#FFCDD2' }, text: { color: '#D32F2F', fontWeight: 'bold' } }
              };
              setMarkedDates(updatedMarked);
              setSelectedDate(''); // Limpa a seleção
              // Poderia navegar para 'Minhas Reservas' aqui
              // router.push('/my-reservations');
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#004D40" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{`Reservar: ${spaceName || 'Espaço'}`}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.instructionText}>Selecione uma data disponível no calendário:</Text>
        <Calendar
          style={styles.calendar}
          onDayPress={handleDayPress}
          markedDates={markedDates}
          markingType={'custom'}
          minDate={new Date().toISOString().split('T')[0]}
          theme={{
            calendarBackground: '#FFFFFF',
            textSectionTitleColor: '#00796B',
            selectedDayBackgroundColor: '#00796B',
            selectedDayTextColor: '#ffffff',
            todayTextColor: '#00796B',
            dayTextColor: '#2d4150',
            textDisabledColor: '#d9e1e8',
            dotColor: '#00796B',
            selectedDotColor: '#ffffff',
            arrowColor: '#00796B',
            disabledArrowColor: '#d9e1e8',
            monthTextColor: '#004D40',
            indicatorColor: 'blue',
            textDayFontWeight: '300',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '500',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 14
          }}
        />

        {selectedDate ? (
          <Text style={styles.selectedDateText}>
            Data selecionada: {selectedDate}
          </Text>
        ) : null}

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmReservation}>
          <Text style={styles.confirmButtonText}>Confirmar Reserva</Text>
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40',
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  instructionText: {
    fontSize: 16,
    color: '#004D40',
    marginBottom: 15,
    textAlign: 'center',
  },
  calendar: {
    borderWidth: 1,
    borderColor: '#B2DFDB',
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  selectedDateText: {
      textAlign: 'center',
      fontSize: 16,
      color: '#004D40',
      fontWeight: 'bold',
      marginVertical: 15,
  },
  confirmButton: {
    backgroundColor: '#00796B',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
