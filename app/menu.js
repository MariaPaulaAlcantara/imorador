import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';  // Hook para navegação

export default function MenuScreen() {
  const router = useRouter();  // Hook para navegação
  const nomeCondomino = "Maria Paula";
  const apartamento = "Apto 203";

  const menuItems = [
    "Usuários",
    "Mural",
    "Multas",
    "Encomendas",
    "Votações",
    "Pets",  // Item de Pets
    "Sair",
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileContainer}>
          <View style={styles.avatarPlaceholder} />
          <View>
            <Text style={styles.nome}>{nomeCondomino}</Text>
            <Text style={styles.apartamento}>{apartamento}</Text>
          </View>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.menu}>
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                if (item === "Pets") {
                  router.push('/pets');  // Navegação para Pets usando o expo-router
                }
              }}
            >
              <Text style={styles.menuText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
    paddingHorizontal: 20,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#CCC",
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
  },
  apartamento: {
    fontSize: 16,
    color: "#666",
  },
  menu: {
    padding: 20,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  menuItem: {
    width: "48%",
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  menuText: {
    fontSize: 16,
  },
});
