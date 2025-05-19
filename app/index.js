import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router"; // 👈 IMPORTANTE

export default function LoginScreen() {
  const router = useRouter(); // 👈 Hook para navegar

  return (
    <View style={styles.container}>
      <Text style={styles.title}>iMorador</Text>
      <Text style={styles.subtitle}>Acesso ao condomínio</Text>

      <TextInput
        style={styles.input}
        placeholder="CPF"
        placeholderTextColor="#213635"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#213635"
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/menu")} // Navegação ao Menu
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.link}>Esqueci minha senha</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0A0C0D",
  },
  subtitle: {
    fontSize: 16,
    color: "#213635",
    marginBottom: 24,
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#ffffff",
    borderColor: "#1C5052",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    color: "#0A0C0D",
  },
  button: {
    backgroundColor: "#348E91",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#F2F2F2",
    fontSize: 16,
    fontWeight: "bold",
  },
  link: {
    marginTop: 12,
    color: "#1C5052",
    textDecorationLine: "underline",
  },
});
