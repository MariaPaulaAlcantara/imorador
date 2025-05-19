// src/screens/MenuScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

export default function MenuScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.userName}>Olá, Maria Paula</Text>
      <Text style={styles.userInfo}>Bloco A • Ap 302</Text>

      <View style={styles.menuContainer}>
        <MenuButton label="Avisos" />
        <MenuButton label="Multas" />
        <MenuButton label="Encomendas" />
        <MenuButton label="Votações" />
        <MenuButton label="Pets" />
      </View>
    </ScrollView>
  );
}

function MenuButton({ label }) {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F2F2F2",
    padding: 24,
    alignItems: "center",
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0A0C0D",
    marginTop: 40,
  },
  userInfo: {
    fontSize: 16,
    color: "#213635",
    marginBottom: 24,
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },
  button: {
    backgroundColor: "#fff",
    borderColor: "#1C5052",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    width: 140,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    margin: 8,
  },
  label: {
    color: "#1C5052",
    fontWeight: "600",
    fontSize: 16,
  },
});
