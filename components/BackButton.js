import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";  // Importando o hook de navegação

export default function BackButton() {
  const router = useRouter();  // Hook para navegação

  return (
    <TouchableOpacity style={styles.button} onPress={() => router.back()}>
      <Text style={styles.buttonText}>Voltar</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#348E91", // Cor do botão
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,  // Espaçamento para garantir que fique no topo
    alignSelf: "flex-start",  // Alinha o botão à esquerda
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
