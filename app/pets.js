import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function PetsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pets</Text>
      <Text style={styles.text}>Aqui vão os detalhes dos Pets!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0A0C0D",
  },
  text: {
    fontSize: 16,
    color: "#666",
  },
});
