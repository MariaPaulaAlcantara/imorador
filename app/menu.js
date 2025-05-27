import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert, // Importar Alert para o pop-up
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function MenuScreen() {
  const router = useRouter();
  const nomeCondomino = "Maria Paula";
  const apartamento = "Apto 203";

  const menuItems = [
    { name: "Usuários", icon: "people-outline", route: "/users" },
    { name: "Mural", icon: "article", route: "/mural" },
    { name: "Multas", icon: "receipt-long", route: "/fines" },
    { name: "Encomendas", icon: "inventory-2", route: "/packages" },
    { name: "Votações", icon: "how-to-vote", route: "/voting" },
    { name: "Pets", icon: "pets", route: "/pets" },
    { name: "Reservas", icon: "event", route: "/reservations" },
    { name: "Convite", icon: "how-to-reg", route: "/invitations" },
    { name: "Configurações", icon: "settings", route: "/settings" }, // Novo item de Configurações
    { name: "Sair", icon: "logout", route: "/" }, // Rota corrigida para a tela de login (raiz)
  ];

  // Função para mostrar o pop-up de confirmação de saída
  const showLogoutConfirmation = () => {
    Alert.alert(
      "Confirmar Saída", // Título do Alerta
      "Tem a certeza que deseja sair do aplicativo?", // Mensagem
      [
        {
          text: "Cancelar",
          onPress: () => console.log("Saída cancelada"),
          style: "cancel",
        },
        {
          text: "Sim",
          onPress: () => {
            // Lógica de logout (ex: limpar SecureStore, etc.) pode ser adicionada aqui
            console.log("Utilizador confirmou a saída");
            // Corrigido: Navega para a rota raiz ('/') que geralmente é o login (index.js)
            router.replace('/');
          },
          style: "destructive", // Estilo para ação destrutiva (opcional)
        },
      ],
      { cancelable: false } // Impede que o alerta seja fechado tocando fora dele
    );
  };

  const handleNavigation = (item) => {
    if (item.route) {
      // Se for o item "Sair", mostra o pop-up de confirmação
      if (item.name === 'Sair') {
        showLogoutConfirmation();
      } else {
        // Para outros itens, navega normalmente
        router.push(item.route);
      }
    } else {
      console.log("Rota não definida para o item:", item.name);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <View style={styles.profileContainer}>
          <View style={styles.avatarPlaceholder}>
            <MaterialIcons name="person" size={30} color="#004D40" />
          </View>
          <View>
            <Text style={styles.nome}>{nomeCondomino}</Text>
            <Text style={styles.apartamento}>{apartamento}</Text>
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.menuContainer}>
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigation(item)} // Passa o objeto item inteiro
            >
              <MaterialIcons name={item.icon} size={32} color="#00796B" style={styles.menuIcon} />
              <Text style={styles.menuText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
    paddingTop: StatusBar.currentHeight || 40,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
    marginBottom: 10,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#B2DFDB",
    justifyContent: 'center',
    alignItems: 'center',
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#004D40",
  },
  apartamento: {
    fontSize: 16,
    color: "#00796B",
  },
  menuContainer: {
    padding: 20,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  menuItem: {
    width: "48%", // Ajuste para caber mais itens se necessário
    backgroundColor: "#FFFFFF",
    paddingVertical: 25,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3,
  },
  menuIcon: {
    marginBottom: 10,
  },
  menuText: {
    fontSize: 16,
    color: "#004D40",
    fontWeight: '500',
    textAlign: 'center',
  },
});
