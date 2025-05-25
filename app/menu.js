import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons'; // Importar ícones

export default function MenuScreen() {
  const router = useRouter();
  const nomeCondomino = "Maria Paula";
  const apartamento = "Apto 203";

  // Mapeamento de itens do menu para ícones
  const menuItems = [
    { name: "Usuários", icon: "people-outline", route: "/users" }, // Exemplo de rota
    { name: "Mural", icon: "article", route: "/mural" },
    { name: "Multas", icon: "receipt-long", route: "/fines" },
    { name: "Encomendas", icon: "inventory-2", route: "/packages" },
    { name: "Votações", icon: "how-to-vote", route: "/voting" },
    { name: "Pets", icon: "pets", route: "/pets" }, // Rota para Pets
    { name: "Sair", icon: "logout", route: "/login" }, // Exemplo de rota para sair
  ];

  const handleNavigation = (route) => {
    if (route) {
      // Se for a rota de login (Sair), talvez limpar sessão antes?
      if (route === '/login') {
        // Lógica de logout aqui (ex: limpar SecureStore, etc.)
        router.replace(route); // Usar replace para não poder voltar para o menu
      } else {
        router.push(route);
      }
    } else {
      // Ação padrão ou alerta se a rota não estiver definida
      console.log("Rota não definida");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.header}>
        <View style={styles.profileContainer}>
          {/* Ícone de Avatar */}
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
              onPress={() => handleNavigation(item.route)}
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
    backgroundColor: '#E0F2F7', // Fundo azul claro suave
  },
  header: {
    paddingTop: StatusBar.currentHeight || 40, // Ajuste para status bar
    paddingBottom: 20,
    backgroundColor: "#FFFFFF", // Cabeçalho branco
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20, // Bordas arredondadas inferiores
    borderBottomRightRadius: 20,
    elevation: 4, // Sombra suave
    marginBottom: 10, // Espaço antes do grid
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  avatarPlaceholder: {
    width: 60, // Avatar maior
    height: 60,
    borderRadius: 30, // Círculo perfeito
    backgroundColor: "#B2DFDB", // Fundo verde claro para o avatar
    justifyContent: 'center',
    alignItems: 'center',
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#004D40", // Verde escuro
  },
  apartamento: {
    fontSize: 16,
    color: "#00796B", // Verde médio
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
    width: "48%", // Mantém duas colunas
    backgroundColor: "#FFFFFF",
    paddingVertical: 25, // Aumentar padding vertical
    paddingHorizontal: 15,
    borderRadius: 15, // Bordas mais arredondadas
    marginBottom: 15,
    alignItems: 'center', // Centralizar conteúdo
    elevation: 3, // Sombra leve nos cards
  },
  menuIcon: {
    marginBottom: 10, // Espaço entre ícone e texto
  },
  menuText: {
    fontSize: 16,
    color: "#004D40", // Verde escuro
    fontWeight: '500',
    textAlign: 'center',
  },
});
